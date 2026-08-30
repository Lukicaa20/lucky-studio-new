import useReveal from "../hooks/useReveal";
import Carousel from "./Carousel";

// Tri glavna proizvoda. Svaki se objašnjava istim redoslijedom:
// što je → kako se koristi → za koga je. Raspored je fiksan da se
// sekcije čitaju kao ista stvar, a ne kao tri različita teksta.
//
// Slike su Lukine, iz njegovih .blend fajlova: Zid rekorda iz
// _render_dijelovi/ (web_dijelovi.py), 3D staze iz Vaganski vrh/v2/
// _render_web2/ (web_slike_staza.py). Brojke u natpisima izmjerene su na
// modelima — bounding boxovi dijelova, custom propovi karte — ne
// procijenjene.
const products = [
  {
    id: "zid-rekorda",
    index: "01",
    tag: "Kućna teretana",
    title: "Zid rekorda",
    hook: "Rekord se ne zapisuje. Postavlja se.",
    // Prva cijena na stranici. Stoji samo ovdje jer je samo ova
    // odlučena — druga dva proizvoda nemaju polje umjesto da im stoji
    // prazno ili „upit". Formulacija je Lukina, doslovno: najosnovniji
    // model je ime i tri vježbe, bez mogućnosti mijenjanja ičega.
    cijena: {
      oznaka: "Osnovni model",
      iznos: "49 €",
      // Prvo što se dobiva, pa tek onda čime je ograničeno. Obrnuto bi
      // se čitalo kao isprika. Da dostava nije uključena, ovdje bi
      // morao stajati „+ dostava" — cijena na webu bez toga čita kao
      // dostavljena, a to se sazna tek kad stigne račun.
      opis: "Cijela ploča, svih 86 dijelova, s dostavom u Hrvatskoj.",
      nota: "Ime i tri vježbe su jedino što se bira.",
    },
    // Prva slika je cijela ploča sprijeda, sve ostale su popis dijelova
    // redoslijedom sklapanja — dio je izvučen naprijed, ostatak ploče
    // ostaje iza njega. Kupac iz trake pročita što dobije u kutiji.
    slides: [
      {
        src: "/zid-rekorda/01_ploca_ortho.webp",
        alt: "Cijela ploča snimljena ravno sprijeda",
        natpis: "Tvoji rekordi. Na zidu.",
        caption:
          "303 × 240 mm, strši 46 mm iz zida. Okvir, ploča, rack, tri šipke i 40 utega — 86 dijelova, nijedan vijak.",
      },
      {
        src: "/zid-rekorda/02_okvir.webp",
        alt: "Okvir izvučen ispred ploče koja ostaje iza njega",
        natpis: "Okvir",
        caption:
          "Četiri letve debljine 15,7 mm, spojene pinovima u kutovima. Ploča ulazi u žlijeb gotovo 6 mm po strani.",
      },
      {
        src: "/zid-rekorda/03_ploca.webp",
        alt: "Ploča od cigle izvučena iz okvira, s rupama za trnove",
        natpis: "Ploča",
        caption:
          "Zid od cigle u dvije polovice, 10 mm debele. Svaka rupa je ležište — za trn, za nogu racka ili za pločicu.",
      },
      {
        src: "/zid-rekorda/04_ime.webp",
        alt: "Pločica s imenom izvučena ispred svoja dva ležišta",
        natpis: "Pločica s imenom",
        caption:
          "81 × 33 mm, isprintana u dvije boje. Sjeda na dva trna i vadi se ako se ikad mijenja.",
      },
      {
        src: "/zid-rekorda/05_vjezbe.webp",
        alt: "Tri pločice s vježbama izvučene ispred racka",
        natpis: "Pločice s vježbama",
        caption:
          "Tri komada, biraju se pri narudžbi. Iste dvije boje kao ime.",
      },
      {
        src: "/zid-rekorda/06_drzaci_utega.webp",
        alt: "Tri trna za utege izvučena iz ploče",
        natpis: "Držači za utege",
        caption:
          "Sedam trnova, promjera 24 mm. Duljina svakog je po stogu koji na njega ide — na 25 idu četiri ploče, na 20 njih šest.",
      },
      {
        src: "/zid-rekorda/07_utezi.webp",
        alt: "Utezi od 25, 20 i 15 kg izvučeni sa svojih stogova",
        natpis: "40 utega, sedam kilaža",
        caption:
          "25 · 20 · 15 · 10 · 5 · 2,5 · 1,25 — zajedno 422,5 kg. Najveći je promjera 33 mm.",
      },
      {
        src: "/zid-rekorda/08_stopper.webp",
        alt: "Stopper skinut s trna, ploča meka iza njega",
        natpis: "Stopper",
        caption:
          "Kapica od 15 mm koja drži stog na trnu. Sedam komada, po jedan na svaki trn.",
      },
      {
        src: "/zid-rekorda/09_sipke.webp",
        alt: "Tri šipke izvučene iz držača",
        natpis: "Šipke",
        caption:
          "Tri komada, 159 mm duge. Skidaju se i vraćaju rukom, kao prave.",
      },
      {
        src: "/zid-rekorda/10_drzac_sipke.webp",
        alt: "Držač šipke izvučen ispred rastera rupa na racku",
        natpis: "Držač za šipku",
        caption:
          "Kuka koja nosi šipku. Rack ima 11 rupa u koraku od 10,19 mm, pa se rekord pomakne bez alata.",
      },
      {
        src: "/zid-rekorda/11_pin.webp",
        alt: "Pin izvučen iz rupe racka",
        natpis: "Pin",
        caption:
          "Drži držač na mjestu. Tijelo je 5,84 mm, rupa 6,00 — osam stotinki zraka po strani.",
      },
      {
        src: "/zid-rekorda/12_drzac_zid.webp",
        alt: "Nazubljeni držač za zid, odvojen od poleđine ploče",
        natpis: "Držač za zid",
        caption:
          "Nazubljen, 50 mm širok. Daje nekoliko pozicija, pa se ploča poravna bez ponovnog bušenja.",
      },
      {
        src: "/zid-rekorda/13_logo.webp",
        alt: "Logo utisnut u poleđinu ploče, otkriven kosim svjetlom",
        natpis: "Logo",
        caption:
          "Nije naljepnica nego oblik u samoj ploči, na poleđini. Vidi se tek kad svjetlo padne ukoso.",
      },
    ],
    what:
      "Minijaturna teretana u okviru — zid od cigle, rack, tri šipke i 40 utega. " +
      "Sklop od 86 isprintanih dijelova, bez ijednog vijka.",
    how:
      "Izvučeš pin, pomakneš držač na sljedeću rupu, dodaš uteg. Pet sekundi, " +
      "bez alata — i ploča pokazuje novu brojku.",
    who:
      "Treneru i kineziologu za zid u teretani. Onome tko je tek počeo, da prvi " +
      "rekordi imaju gdje stajati. I kao poklon nekome tko trenira.",
    specs: [
      "303 × 240 mm",
      "46 mm dubine",
      "86 dijelova",
      "422,5 kg u utezima",
      "7 kilaža: 25 → 1,25 kg",
    ],
  },
  {
    id: "karte-staza",
    index: "02",
    tag: "Uspomena s terena",
    title: "3D staze",
    hook: "Staza koju si prošao, u reljefu.",
    // Druga odlučena cijena. Luka je 30 € odabrao nakon što sam upozorio
    // da je karta jedini proizvod s dizajnerskim radom po narudžbi —
    // svaka je druga planina — a ispada jeftinija od ploče kojoj se
    // mijenja samo ime i tri vježbe. Odluka je njegova i stoji.
    //
    // Dostava je uključena kao i kod ploče: dvije različite politike na
    // istoj stranici tražile bi da se obje objašnjavaju.
    cijena: {
      oznaka: "Kompletna karta",
      iznos: "30 €",
      opis: "Sva tri komada — karta, postolje i staza — s dostavom u Hrvatskoj.",
      nota: "Svaka se slaže za svoju stazu.",
    },
    // Vaganski vrh je konkretan primjer, ne uzorak — sve brojke u
    // natpisima izmjerene su na tom modelu (TrailPrint3D custom propovi
    // karte i polja postolja), ne procijenjene. Kadrovi su iz
    // web_slike_staza.py uz .blend.
    //
    // Prvo cijeli komad odozgo, pa tri komada od kojih se sastoji (karta
    // i staza su za render doslovno podignute s postolja), pa ono što se
    // na karti stvarno vidi, pa detalji izrade.
    slides: [
      {
        src: "/3d-staze/01_odozgo_ortho.webp",
        alt: "Cijela karta Vaganskog vrha na crnom postolju, snimljena ravno odozgo",
        natpis: "Vaganski vrh, cijeli",
        caption:
          "Šesterokut od 120 mm pokriva 32,19 km Velebita. Mjerilo je 1:268 210 — svaki milimetar karte je 268 metara terena.",
      },
      {
        src: "/3d-staze/02_karta.webp",
        alt: "Karta podignuta s postolja, vidi se da je zaseban komad s debljinom",
        natpis: "Karta",
        caption:
          "Sam reljef, isprintan zasebno. 12 481 vrh iz visinskih podataka, obojen po stvarnoj pokrivenosti tla iz OpenStreetMapa.",
      },
      {
        src: "/3d-staze/03_postolje.webp",
        alt: "Prazno postolje s ležištem i natpisima po rubu",
        natpis: "Postolje",
        caption:
          "Nosi šest natpisa i ležište u koje karta sjeda. Printa se crno, pa reljef ostaje jedina boja.",
      },
      {
        src: "/3d-staze/04_staza.webp",
        alt: "Crvena staza kako lebdi iznad svog utora u karti",
        natpis: "Staza",
        caption:
          "Zaseban komad, 2,2 mm širok. Utor u karti je 0,4 mm širi od nje — uđe prstom i ostane. To je namjerno zadnji korak.",
      },
      {
        src: "/3d-staze/05_paklenica.webp",
        alt: "Dva kanjona Paklenice urezana u morsku stranu Velebita",
        natpis: "Paklenica",
        caption:
          "Velika i Mala, obje urezane u morsku stranu. Nisu naglašene rukom — to je mjereni teren, isti podatak kao i sve ostalo.",
      },
      {
        src: "/3d-staze/06_more.webp",
        alt: "Jadran na najnižem dijelu karte, s Velebitom koji se diže iza njega",
        natpis: "Jadran",
        caption:
          "Plavo leži na najnižoj točki karte i dolazi iz OpenStreetMapa. Odatle se Velebit diže 1750 m, na dužini od nekoliko kilometara.",
      },
      {
        src: "/3d-staze/07_lika_primorje.webp",
        alt: "Karta nisko s jugoistoka: lijevo pad prema moru, desno visoravan",
        natpis: "Lika i Primorje",
        caption:
          "S jedne strane pad u more, s druge visoravan koja se drži na 350 do 860 m. Ista karta, dvije potpuno različite strane.",
      },
      {
        src: "/3d-staze/08_vrh.webp",
        alt: "Vrh Vaganskog s crvenom stazom i sivom stijenom oko nje",
        natpis: "Vaganski vrh",
        caption:
          "Najviši vrh Velebita, i točka gdje staza staje. Sivo nije sjena nego stijena, zeleno je šuma — oboje iz OpenStreetMapa.",
      },
      {
        src: "/3d-staze/09_tekst.webp",
        alt: "Natpis VAGANSKI VRH utisnut u rub postolja",
        natpis: "Natpisi",
        caption:
          "Vrh, polazište, dužina, uspon, ime i datum — svaki na svojoj stranici. Pojas je 9,8 mm i u njega stane slovo od 4,9 mm.",
      },
      {
        src: "/3d-staze/10_leziste.webp",
        alt: "Kut postolja gdje karta sjeda u udubljenje",
        natpis: "Ležište",
        caption:
          "Udubljenje duboko 1 mm s uvodnom kosinom. Bez njega se karta zalijepi nakrivo, a greška završi baš u pojasu gdje stoji tekst.",
      },
    ],
    what:
      "Fizički model stvarnog terena s ucrtanom rutom. Vaganski vrh: 32,19 km " +
      "Velebita na šesterokutu od 120 mm. Dosad još Grabovača, Krčmar, Vir i Visočica.",
    how:
      "Dolazi kao tri komada. Kartu zalijepiš u ležište postolja, stazu utisneš " +
      "sam — to je namjerno zadnji korak.",
    who:
      "Planinaru koji ima stazu koja mu nešto znači. Trkaču nakon prve utrke. " +
      "Klubu koji traži nagradu vezanu uz konkretno mjesto.",
    specs: [
      "120 mm šesterokut",
      "32,19 km karte",
      "1750 m visinske",
      "18,46 km rute",
      "712 m uspona",
    ],
  },
  {
    id: "litofanija",
    index: "03",
    tag: "Fotografija u materijalu",
    title: "Litofanija",
    hook: "Slika koja se pojavi tek kad je osvijetliš.",
    // Jedini raspon na stranici, i jedini opravdan: litofanija nema
    // standardnu veličinu, pa je raspon svojstvo proizvoda a ne
    // neodlučnost. Nota to kaže naglas — inače „10–35 €" čita kao da
    // cijena nije određena i svatko pretpostavi donju granicu.
    //
    // Donja granica je Lukina. Gornja je izvedena iz karte staza:
    // ploča od ~150×200 mm je ~100 g i ~15 h, isti red posla kao karta
    // (220 g, 16 h, 30 €), plus rad po narudžbi oko kupčeve slike.
    cijena: {
      oznaka: "Po veličini",
      iznos: "10 – 35 €",
      opis: "Ovisi o veličini ploče. S dostavom u Hrvatskoj, kao i ostalo.",
      nota: "Veličina se dogovara uz sliku — nema fiksnih formata.",
    },
    // Jedini proizvod sa stvarnim fotografijama umjesto rendera. Kadar
    // je 4:3 pejzaž, a traka na 768–1024 px ostavi samo 44% širine
    // pejzažne slike — zato su singlovi obrezani na 4:5 u
    // convert-renders.mjs, a grupni kadrovi idu `fit: "contain"` jer
    // im je širina reda sadržaj, isto kao obliku karte staze.
    //
    // Pet singlova su pet stvarno isprintanih veličina, redom kojim su
    // snimljeni — od najmanje prema najvećoj.
    slides: [
      {
        src: "/litofanija/01_ugasena.webp",
        fit: "contain",
        // Jedini kadar snimljen po danu — bijeli stol pod natpisom.
        svijetla: true,
        alt: "Pet bijelih pločica poredanih po veličini na stolu, po dnevnom svjetlu, bez osvjetljenja s leđa",
        natpis: "Ugašeno",
        caption:
          "Danju je to bijela pločica s jedva vidljivim reljefom. Nitko ne zna što je dok se ne upali.",
      },
      {
        src: "/litofanija/02_upaljena.webp",
        fit: "contain",
        alt: "Isti raspored pet pločica, sada osvijetljen s leđa — u svakoj se vidi isti portret",
        natpis: "Upaljeno",
        caption:
          "Isti stol, isti raspored, svjetlo iza. Debljina materijala postaje slika.",
      },
      {
        src: "/litofanija/03_pet.webp",
        fit: "contain",
        alt: "Pet osvijetljenih pločica u nizu u mraku, od najmanje do najveće",
        natpis: "Pet veličina",
        caption: "Ista fotografija pet puta. Mijenja se samo širina pločice.",
      },
      {
        src: "/litofanija/04_40mm.webp",
        alt: "Najveća pločica, 40 mm široka, osvijetljena s leđa, uz upaljač za usporedbu veličine",
        natpis: "40 mm",
        caption:
          "Najveća u nizu, i jedina na kojoj se čita i krajolik iza lica. Slika je urezana u debljinu, ne otisnuta — nema se što izlizati.",
      },
      {
        src: "/litofanija/05_32mm.webp",
        alt: "Pločica od 32 mm uz upaljač, osvijetljena s leđa",
        natpis: "32 mm",
        caption: "Detalj još drži sve — nabori rukava, ruke, obrisi iza.",
      },
      {
        src: "/litofanija/06_25mm.webp",
        alt: "Pločica od 25 mm uz upaljač, otprilike jednake širine kao on",
        natpis: "25 mm",
        caption: "Otprilike široka koliko i upaljač. Lice je i dalje mirno.",
      },
      {
        src: "/litofanija/07_20mm.webp",
        alt: "Pločica od 20 mm uz upaljač, osvijetljena s leđa",
        natpis: "20 mm",
        caption: "Krajolik iza se povlači, lice ostaje čitko.",
      },
      {
        src: "/litofanija/08_16mm.webp",
        alt: "Najmanja pločica, 16 mm široka, uz upaljač koji je nadvisuje",
        natpis: "16 mm",
        caption:
          "Najmanja isprobana. Uža je od upaljača, a lice se i dalje čita.",
      },
      {
        src: "/litofanija/09_izbliza.webp",
        fit: "contain",
        alt: "Dvije osvijetljene pločice izbliza, iz niskog kuta, sa svjetlom koje probija kroz materijal",
        natpis: "Izbliza",
        caption:
          "Iz niskog kuta se vidi da svjetlo prolazi kroz materijal, a ne pada na njega.",
      },
      {
        src: "/litofanija/10_svjetlo.webp",
        fit: "contain",
        alt: "Pet pločica ispred male okrugle žarulje koja ih osvjetljava s leđa",
        natpis: "Svjetlo iza",
        caption:
          "Dovoljna je jedna žarulja iza. Što je svjetlo mekše, to je prijelaz čišći.",
      },
    ],
    what:
      "Fotografija zapisana u debljini materijala — svjetlije je tanje, " +
      "tamnije deblje. Danju je obična bijela ploča; kad je osvijetliš s " +
      "leđa, slika izađe van.",
    how:
      "Ide ispred svjetla — na prozor, na stalak s LED trakom, u noćnu " +
      "lampu ili u okvir s pozadinskim osvjetljenjem. Oblik se bira uz " +
      "sliku. Sliku šalješ pri narudžbi.",
    who:
      "Za poklon s osobnom fotografijom, kad slika u okviru nije dovoljna. " +
      "Ugašena je bijela ploča i nitko ne zna što je; upali se i pojavi se " +
      "lice. Taj trenutak je cijeli poklon.",
    // Ovdje piše što radi, ne što ne smije. Prva verzija je zabranjivala
    // grupne fotke — Luka ih je isprintao i lica su ostala čitka i na
    // maloj ploči, pa je ta tvrdnja pala. Ostalo je ono što stvarno
    // pomaže, jer se svjetlina pretvara u debljinu.
    //
    // Najmanja veličina je izmjerena testnom pločom: Mona Lisa u pet
    // širina (40, 32, 25, 20, 16 mm). Sve se čitaju, pa 16 mm stoji kao
    // donja granica — ali vrijedi samo za kadar u kojem je lice cijela
    // slika. Zato ta ograda stoji u istoj rečenici, ne ispod nje.
    vazno: {
      naslov: "Koja slika najbolje ispadne",
      tocke: [
        "Skoro svaka. I grupne rade — isprobano, lica ostaju čitka i na maloj ploči.",
        "Lice neka ispunjava kadar. Na ploči od 16 mm — najmanjoj koju sam isprobao — Mona Lisa se i dalje čita, jer je lice cijela slika.",
        "Najjače ispadnu one s jasnim svijetlim i tamnim dijelovima; sunce i sjena rade posao.",
        "Mirnija pozadina pusti lica naprijed.",
        "Pošalji najveću verziju koju imaš, ravno s mobitela. Više piksela, finiji detalj.",
      ],
    },
    // Izmjereno na testnoj ploči, ne procijenjeno: 16 mm je najmanja
    // širina koja se još čita, 0,6 mm je najtanje (najsvjetlije) mjesto,
    // 3 mm najdeblje (crno), sloj 0,16 mm.
    specs: ["od 16 mm naviše", "0,6 do 3 mm debljine", "0,16 mm sloj"],
  },
];

const Product = ({ product }) => {
  const revealRef = useReveal();

  return (
    <article ref={revealRef} className="product" id={product.id}>
      {/* Medijski stupac dodiruje rub ekrana; tekst se vraća u
          čitljivu širinu. Strane se izmjenjuju po proizvodu. */}
      <div className="product__media">
        {product.slides.length > 0 ? (
          <Carousel
            slides={product.slides}
            label={`Slike — ${product.title}`}
          />
        ) : (
          <div className="product__media-empty">
            <p>Fotografije uskoro</p>
          </div>
        )}
      </div>

      <div className="product__text">
        <div className="product__head">
          <p className="product__tag">{product.tag}</p>
          <div className="product__headline">
            <span className="product__index">{product.index}</span>
            <h3>{product.title}</h3>
          </div>
          <p className="product__hook">{product.hook}</p>
        </div>

        <dl className="product__facts">
          <div>
            <dt>Što je</dt>
            <dd>{product.what}</dd>
          </div>
          <div>
            <dt>Kako se koristi</dt>
            <dd>{product.how}</dd>
          </div>
          <div>
            <dt>Za koga je</dt>
            <dd>{product.who}</dd>
          </div>
        </dl>

        {/* Cijena ima vlastiti okvir, ne redak u popisu gore — taj popis
            mora ostati isti kroz sve proizvode, a cijenu zasad ima samo
            jedan. Tko je nema, ovdje nema ničega. */}
        {product.cijena ? (
          <div className="product__cijena">
            <p className="product__cijena-oznaka">{product.cijena.oznaka}</p>
            <p className="product__cijena-iznos">{product.cijena.iznos}</p>
            <p className="product__cijena-opis">{product.cijena.opis}</p>
            {product.cijena.nota ? (
              <p className="product__cijena-nota">{product.cijena.nota}</p>
            ) : null}
          </div>
        ) : null}

        {/* Stoji izvan popisa Što je / Kako se koristi / Za koga je jer
            raspored tih triju mora ostati isti kroz sve proizvode. Ovo
            nije opis proizvoda nego ono što kupac mora znati prije nego
            pošalje sliku. */}
        {product.vazno ? (
          <div className="product__vazno">
            <p className="product__vazno-naslov">{product.vazno.naslov}</p>
            <ul>
              {product.vazno.tocke.map((tocka) => (
                <li key={tocka}>{tocka}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {product.specs.length > 0 ? (
          <ul className="product__specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
};

const Products = () => {
  const revealRef = useReveal();

  return (
    <section className="products" id="trgovina">
      {/* Ovo je ulaz u trgovinu, ne još jedan naslov u nizu — zato ima
          zraka oko sebe i popis onoga što je unutra. Popis nije ukras:
          to su jedine tri stvari koje se mogu naručiti. */}
      <div ref={revealRef} className="products__intro">
        <p className="products__eyebrow">Što radimo</p>
        <h2>Trgovina</h2>
        <p className="products__lead">
          Tri proizvoda koja radimo od početka do kraja — modelirani u
          Blenderu, isprintani i sastavljeni ovdje. Svaki se personalizira
          prije printa, pa nema dva ista komada.
        </p>

        <ul className="products__index">
          {products.map((product) => (
            <li key={product.id}>
              <a href={`#${product.id}`}>
                <span className="products__index-num">{product.index}</span>
                <span className="products__index-ime">{product.title}</span>
                <span className="products__index-tag">{product.tag}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="products__nota">
          Naručuje se porukom — detalji se dogovore prije nego išta krene u
          print.
        </p>
      </div>

      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </section>
  );
};

export default Products;
