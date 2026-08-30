// Konverzija Blender rendera u WebP za web.
//
// Renderi žive uz .blend, ne u ovom repou — ovdje ulaze samo gotove
// WebP verzije. Pokretanje:  node scripts/convert-renders.mjs
//
// Kad stignu slike za 3D staze i litofaniju, dodaj im blok u GRUPE.

import sharp from "sharp";
import { mkdirSync, statSync, existsSync } from "node:fs";
import { basename, join } from "node:path";

const BLENDER = "C:/Users/PC/OneDrive/Desktop/Blender/modeli/modeli dosad";
// Fotografije s mobitela. Za razliku od rendera, ovo su jedini primjerci —
// ne da ih se ponovno napraviti skriptom — pa imaju stalnu mapu umjesto da
// stoje ondje gdje ih je prijenos s telefona ispljunuo. Mapa je pod
// OneDriveom, dakle sinkronizirana. Nove fotke idu u "_novo", pa se
// razvrstaju u mapu sekcije i preimenuju po slajdu na koji idu.
const FOTKE = "C:/Users/PC/OneDrive/Desktop/Lucky slike";
const PUBLIC = new URL("../public/", import.meta.url).pathname.replace(/^\//, "");

// Slika je ime datoteke, ili { ime, tamnije } kad treba potamniti.
// `tamnije` je množitelj svjetline (0.82 = 18% tamnije); crno ostaje
// crno jer je množenje, ne oduzimanje.
//
// Grupa može imati `pozadina: "#rrggbb"` — tada se izmjeri boja kuta
// slike i cijeli render pomnoži tako da kut padne točno na tu boju.
// Treba jer view transform u Blenderu pri vrhu svjetline toliko stišće
// da se ciljani hex ne da pogoditi albedom: promjena od 1.4% ne pomakne
// izlaz ni za jednu jedinicu. Pozadina je ravna ploha bez gradijenta,
// pa je množenje ovdje čisto — crno ostaje crno, likovi se pomaknu za
// nešto ispod postotka.
const GRUPE = [
  {
    naziv: "zid-rekorda",
    izvor: `${BLENDER}/Personal record plate/PR board with Claude/_render_dijelovi`,
    // Popis dijelova, redoslijedom sklapanja: prvo cijela ploča, pa
    // okvir i ploča, pa ono što se na nju vješa, pa poleđina.
    slike: [
      // Frontalni ortho kadar je ravnomjerno osvijetljen po cijeloj
      // plohi, pa djeluje svjetlije od kosih kadrova — potamnjen je
      // ovdje, a ne u Blenderu, da ostatak seta ostane netaknut.
      {
        ime: "01_ploca_ortho",
        tamnije: 0.82,
        // Ploča s okvirom zauzima y 399–977 od 1350 i sjedi na 51%
        // visine. Traka je obreže, a natpis pojede donjih 150 px, pa je
        // ulazila 29 px u natpis. Rezanje s vrha je to riješilo ali
        // stvorilo gori problem: okvir je završio u gornjem pojasu koji
        // maska trake stapa s podlogom, pa se izgubio.
        //
        // Zato se platno produžuje umjesto da se reže: 370 px pod
        // pločom spusti joj težište na 40% visine, a 148 px sa strana
        // vraća omjer na 4:5. Predmet time postane manji u kadru — to
        // je i bio cilj, jer je prije doticao oba ruba.
        //
        // Izmjereno na 1440: okvir počinje 82 px ispod ruba trake
        // (maska blijedi do 26), a završava 90 px iznad natpisa.
        prosiri: { lijevo: 148, desno: 148, dolje: 370 },
        // Pozadina rendera je bila svjetlija od podloge sekcije, pa je
        // slika stajala kao siva kutija na crnom. Sad pada točno na --bg
        // i rubovi se maskom stope s podlogom.
        pozadinaPomak: "#050505",
      },
      "02_okvir",
      "03_ploca",
      "04_ime",
      "05_vjezbe",
      "06_drzaci_utega",
      "07_utezi",
      "08_stopper",
      "09_sipke",
      "10_drzac_sipke",
      "11_pin",
      "12_drzac_zid",
      "13_logo",
    ],
  },
  {
    naziv: "3d-staze",
    izvor: `${BLENDER}/3D Trail/Vaganski vrh/v2/_render_web2`,
    // Prvo cijeli komad odozgo, pa tri komada od kojih se sastoji, pa
    // ono što se na karti stvarno vidi, pa detalji izrade.
    slike: [
      "01_odozgo_ortho",
      "02_karta",
      "03_postolje",
      "04_staza",
      "05_paklenica",
      "06_more",
      "07_lika_primorje",
      "08_vrh",
      "09_tekst",
      "10_leziste",
    ],
  },
  {
    naziv: "biznis",
    izvor: "C:/Users/PC/OneDrive/Desktop/Blender/test/svi privjesci/_render_web",
    // Boja kartice u sekciji — bijela na 4.3% preko --bg. Slika sjedi
    // unutar kartice, pa se poklapa s njom, ne s podlogom stranice.
    pozadinaPomak: "#101010",
    slike: [
      "01_turizam",
      "02_brendovi",
      "03_agencije",
      { ime: "04_nfc", pozadinaPomak: "#050505" },
    ],
  },
  {
    naziv: "usluge",
    izvor: `${BLENDER}/Zid motiva/_render_web`,
    // Ista boja kao --inv-bg, podloga sekcije Usluge. Bez toga slika
    // sjedi kao svijetli pravokutnik druge nijanse usred sekcije.
    pozadina: "#f2f0ed",
    // Bez gubitaka: likovi su plohe pune boje, pa lossless ovdje daje
    // sličnu veličinu, a pozadina ostane točno na zadanom hexu. Uz
    // quality 82 se pomakne za jednu jedinicu i ne poklopi se sa sekcijom.
    bezGubitaka: true,
    // Jedan lik po kategoriji, iz likovi.py. Stari set od dvanaest
    // sitnih motiva po slici (motivi.py) ostaje uz .blend projekt.
    slike: [
      "lik_01_superjunaci",
      "lik_02_klubovi",
      "lik_03_igrice",
      "lik_04_filmovi",
      "lik_05_bend",
    ],
  },
  {
    naziv: "litofanija",
    izvor: `${FOTKE}/litofanija`,
    // Jedina grupa koja nisu renderi nego fotografije s mobitela, pa ima
    // svoja pravila: JPEG umjesto PNG-a, veća širina (fina zrnatost se
    // na 1080 razmaže), i bez usklađivanja pozadine — pozadina je soba,
    // ne ravna ploha.
    nastavak: "jpg",
    sirina: 1440,
    // Kadar je 4:3 pejzaž, a traka carousela na 768–1024 px ostavi samo
    // 44% širine pejzažne slike. Zato se svaki singl obreže na 4:5 oko
    // motiva (`motiv` je okvir ploče i upaljača u udjelima izvornika),
    // čime dolazi pod isto pravilo kao renderi: 73% širine, 50% visine.
    // Grupni kadrovi se ne obrezuju — širina reda JE sadržaj, pa idu
    // `fit: "contain"` u Products.jsx.
    slike: [
      { ime: "01_ugasena", vrhTamniji: { alfa: 0.94, do: 0.33 } },
      "02_upaljena",
      "03_pet",
      { ime: "04_40mm", motiv: [0.358, 0.254, 0.757, 0.772] },
      { ime: "05_32mm", motiv: [0.366, 0.295, 0.717, 0.772] },
      { ime: "06_25mm", motiv: [0.358, 0.246, 0.658, 0.737] },
      { ime: "07_20mm", motiv: [0.358, 0.295, 0.618, 0.754] },
      { ime: "08_16mm", motiv: [0.355, 0.307, 0.592, 0.719] },
      "09_izbliza",
      "10_svjetlo",
    ],
  },
  {
    naziv: "svadbe",
    izvor: `${FOTKE}/svadbe`,
    nastavak: "jpg",
    sirina: 1440,
    // Isti par pločica, ugašen pa upaljen — krštenje lijevo, svadba
    // desno. Oba povoda u jednom kadru, pa usluga ne treba dvije slike
    // po povodu ni dva odvojena unosa.
    //
    // Obrezuje se na 4:5 kao i litofanija: par stoji oko sredine kadra
    // i stane u sigurnu kutiju, pa smije ići `cover` bez traka.
    slike: [
      { ime: "01_ugaseno", motiv: [0.265, 0.400, 0.720, 0.700] },
      { ime: "02_upaljeno", motiv: [0.200, 0.510, 0.760, 0.835] },
    ],
  },
];

// Gasi vrh kadra crnim gradijentom. Dnevna fotka litofanije snimljena je
// u kuhinji i gornja trećina je radna ploča s loncima — to je prvi kadar
// sekcije i vuče pogled s proizvoda. Obrezati se ne može: red pločica je
// preširok, pa bi svako rezanje visine napravilo trake veće od dobitka.
// Zato se vrh gasi svjetlom umjesto škarama — čita se kao pad svjetla
// prema stropu, a omjer i cijeli red pločica ostaju netaknuti.
async function ugasiVrh(slika, { alfa, do: kraj }) {
  // metadata() na cjevovodu vraća mjere ULAZA, ne izlaza — zato prvo
  // materijaliziram već smanjenu sliku, pa tek onda slažem sloj po njoj.
  const { data, info } = await slika
    .png()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  slika = (await import("sharp")).default(data);
  const h = Math.round(height * kraj);
  const sloj = Buffer.alloc(width * h * 4);
  for (let y = 0; y < h; y++) {
    // Kubni pad drži punu snagu skoro do kraja pojasa, pa tek naglo
    // pusti. Kvadratni je popuštao prerano — radna ploča je ostajala
    // vidljiva. Pojas mora prestati iznad vrha najviše pločice.
    const a = Math.round(255 * alfa * (1 - Math.pow(y / h, 3)));
    for (let x = 0; x < width; x++) sloj[(y * width + x) * 4 + 3] = a;
  }
  return slika.composite([
    { input: sloj, raw: { width, height: h, channels: 4 }, top: 0, left: 0 },
  ]);
}

// Produžuje platno bojom pozadine. Kad predmet u renderu nema dovoljno
// praznine oko sebe, rezanje ne pomaže — samo ga gura u pojas koji
// maska trake ionako stapa s podlogom. Dodavanje praznine je jedini
// potez koji ga makne s ruba, a ne vidi se jer je pozadina ravna ploha
// koja pri kraju ionako pada točno na --bg.
async function prosiriPlatno(src, prosiri) {
  const boja = await kutSlike(src);
  return {
    top: prosiri.gore ?? 0,
    bottom: prosiri.dolje ?? 0,
    left: prosiri.lijevo ?? 0,
    right: prosiri.desno ?? 0,
    background: { r: Math.round(boja[0]), g: Math.round(boja[1]), b: Math.round(boja[2]), alpha: 1 },
  };
}

// Obrezivanje na 4:5 oko motiva. `popuna` je udio visine kadra koji
// motiv zauzme — 0.62 ostavi zraka gore i dolje, a makne mrtvi stol.
// Ako motiv ne stane, kadar se smanji dok ne stane; ako iskoči preko
// ruba, pomakne se natrag unutra.
function kadarOkoMotiva(motiv, W, H, popuna = 0.62) {
  const [x0, y0, x1, y1] = motiv;
  const visinaMotiva = (y1 - y0) * H;
  const sirinaMotiva = (x1 - x0) * W;
  let h = Math.min(H, visinaMotiva / popuna);
  let w = h * 0.8;
  if (w < sirinaMotiva / popuna) {
    w = Math.min(W, sirinaMotiva / popuna);
    h = Math.min(H, w / 0.8);
    w = h * 0.8;
  }
  const cx = ((x0 + x1) / 2) * W;
  const cy = ((y0 + y1) / 2) * H;
  const left = Math.round(Math.max(0, Math.min(W - w, cx - w / 2)));
  const top = Math.round(Math.max(0, Math.min(H - h, cy - h / 2)));
  return { left, top, width: Math.round(w), height: Math.round(h) };
}

const SIRINA = 1080;
const KVALITETA = 82;

// Izmjeri kut slike i vrati množitelj po kanalu koji ga spusti na cilj.
// Na tamnoj pozadini se ne množi nego pomiče. Množenje koje kut spusti
// s #15 na #10 usput potamni i sam motiv za petinu; pomak od -5 jedinica
// pomakne razinu, a kontrast ostavi na miru.
async function pomakPozadine(src, hex, mnozitelj, kadar = null) {
  const cilj = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const sad = await kutSlike(src, kadar);
  // Množenje se primjenjuje prije pomaka, pa se kut mora preračunati
  // kroz njega — inače pomak cilja svjetlinu koju slika više nema.
  return cilj.map((c, k) => c - sad[k] * mnozitelj[k]);
}

// Kut se mjeri na onome što stvarno ide van. Renderi imaju blagu
// vinjetu, pa kut neobrezanog izvornika nije isti kao kut kadra — bez
// ovoga pozadina promaši cilj za nekoliko jedinica.
async function kutSlike(src, kadar = null) {
  let ulaz = sharp(src).rotate();
  if (kadar) {
    const { width, height } = await sharp(src).rotate().metadata();
    ulaz = sharp(
      await ulaz
        .extract({
          left: Math.round(kadar[0] * width),
          top: Math.round(kadar[1] * height),
          width: Math.round(kadar[2] * width),
          height: Math.round(kadar[3] * height),
        })
        .png()
        .toBuffer(),
    );
  }
  const { data, info } = await ulaz
    .extract({ left: 8, top: 8, width: 48, height: 48 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  return [0, 1, 2].map((k) => {
    let z = 0;
    for (let i = 0; i < n; i += 1) z += data[i * info.channels + k];
    return z / n;
  });
}

async function uskladiPozadinu(src, hex, kadar = null) {
  const cilj = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const sad = await kutSlike(src, kadar);
  return cilj.map((c, k) => c / sad[k]);
}

let prije = 0;
let poslije = 0;

for (const grupa of GRUPE) {
  if (!existsSync(grupa.izvor)) {
    console.log(`preskačem "${grupa.naziv}" — izvor ne postoji:\n  ${grupa.izvor}\n`);
    continue;
  }

  const out = join(PUBLIC, grupa.naziv);
  mkdirSync(out, { recursive: true });
  console.log(`── ${grupa.naziv} ──`);

  for (const stavka of grupa.slike) {
    const { ime, tamnije, pozadinaPomak, motiv, kadar, prosiri } =
      typeof stavka === "string" ? { ime: stavka } : stavka;
    // Fotke imaju svoje ime datoteke (MVIMG_...), pa `izvor` odvaja ime
    // na disku od imena na webu. Renderi ta dva imaju ista.
    const datoteka = (typeof stavka === "string" ? ime : stavka.izvor) ?? ime;
    const src = join(grupa.izvor, `${datoteka}.${grupa.nastavak ?? "png"}`);

    if (!existsSync(src)) {
      console.log(`  NEDOSTAJE: ${ime}.png`);
      continue;
    }

    const dst = join(out, `${ime}.webp`);
    const prijeB = statSync(src).size;

    // Sve tonske korekcije idu u JEDAN linear(): sharpov linear() ne
    // slaže se sam sa sobom — drugi poziv pregazi prvi, pa je lanac
    // .linear(tamnije).linear(pomak) tiho gubio potamnjenje i pozadina
    // je promašivala cilj za točno onoliko koliko je trebala potamniti.
    let mnozitelj = [1, 1, 1];
    let pomak = [0, 0, 0];

    let slika = sharp(src).rotate();
    if (prosiri) slika = slika.extend(await prosiriPlatno(src, prosiri));
    if (kadar) {
      const { width, height } = await sharp(src).rotate().metadata();
      slika = slika.extract({
        left: Math.round(kadar[0] * width),
        top: Math.round(kadar[1] * height),
        width: Math.round(kadar[2] * width),
        height: Math.round(kadar[3] * height),
      });
    }
    if (motiv) {
      const { width, height } = await sharp(src).rotate().metadata();
      slika = slika.extract(kadarOkoMotiva(motiv, width, height));
    }
    slika = slika.resize({
      width: grupa.sirina ?? SIRINA,
      withoutEnlargement: true,
    });
    if (tamnije) mnozitelj = mnozitelj.map((v) => v * tamnije);
    if (grupa.pozadina) {
      const m = await uskladiPozadinu(src, grupa.pozadina, kadar);
      mnozitelj = mnozitelj.map((v, k) => v * m[k]);
    }
    // Slika može nadjačati cilj grupe: kartice su #101010, ali NFC slika
    // stoji na goloj podlozi sekcije, koja je --bg.
    const cilj = pozadinaPomak || grupa.pozadinaPomak;
    if (cilj) pomak = await pomakPozadine(src, cilj, mnozitelj, kadar ?? null);

    if (mnozitelj.some((v) => v !== 1) || pomak.some((v) => v !== 0)) {
      slika = slika.linear(mnozitelj, pomak);
    }

    if (stavka.vrhTamniji) slika = await ugasiVrh(slika, stavka.vrhTamniji);

    await slika
      .webp(grupa.bezGubitaka
        ? { lossless: true, effort: 5 }
        : { quality: KVALITETA, effort: 5 })
      .toFile(dst);

    const poslijeB = statSync(dst).size;
    prije += prijeB;
    poslije += poslijeB;

    console.log(
      `  ${basename(dst).padEnd(24)} ${(prijeB / 1024).toFixed(0).padStart(5)} KB → ` +
        `${(poslijeB / 1024).toFixed(0).padStart(4)} KB`,
    );
  }
  console.log("");
}

if (prije > 0) {
  console.log(
    `ukupno: ${(prije / 1024 / 1024).toFixed(2)} MB → ${(poslije / 1024 / 1024).toFixed(2)} MB ` +
      `(${(100 - (poslije / prije) * 100).toFixed(1)}% manje)`,
  );
}
