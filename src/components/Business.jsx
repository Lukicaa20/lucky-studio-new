import useReveal from "../hooks/useReveal";
import { contact } from "../data/site";

// Serije za firme stoje u vlastitoj sekciji, ne kao treća usluga.
// Razlog je publika: soba i svadba su pokloni pojedincu, a ovdje netko
// naručuje pedeset komada s vlastitim znakom i pita za rok i cijenu.
// Ista sekcija ih je stiskala u isti kalup.
//
// Tri publike su namjerno ravnopravne — Luka radi za sve tri i ne želi
// se zaključati u jednu. Zato mreža od tri, a ne jedna traka s
// naglašenim primjerom.
//
// Svaka publika ima jedan stvarni privjesak kao primjer — renderi su iz
// Lukine scene sa svim privjescima, ne fotografije koje su klijenti
// slali. Pozadina rendera je namjerno ista boja kao kartica, pa slika u
// njoj nema vidljiv rub.
const publike = [
  {
    id: "turizam",
    num: "01",
    ime: "Suvenirnice, hoteli, charter",
    slika: "/biznis/01_turizam.webp",
    alt: "Privjesak apartmana Sandra s Vira — plava pločica sa žutim rubom, natpisom i brojem telefona, obješena o lančić",
    tekst:
      "Suvenir koji nosi ime mjesta — na polici u trgovini, u sobi, na brodu. Gost ga odnese doma i mjesto ide s njim.",
  },
  {
    id: "brendovi",
    num: "02",
    ime: "Dućani, servisi, radionice",
    slika: "/biznis/02_brendovi.webp",
    alt: "Privjesak pilane MI Perušić — smeđa pločica s reljefom naslaganih trupaca i natpisom",
    tekst:
      "Privjesak s tvojim logom koji kupac stvarno zadrži, umjesto letka koji završi u koševi.",
  },
  {
    id: "agencije",
    num: "03",
    ime: "Sajmovi i reklamni pokloni",
    slika: "/biznis/03_agencije.webp",
    alt: "Okrugli privjesak tvrtke VAAP s reljefom radnog stroja i godinom osnutka",
    tekst:
      "Serija u tvojim bojama, s tvojim znakom na svakom komadu. Dijeli se na štandu ili ide uz ponudu.",
  },
];

// Samo ono što je stvarno dogovoreno. Minimalna količina, rok i cijena
// uzorka namjerno nisu ovdje — Luka ih još nije odredio, a izmišljena
// brojka na ovom mjestu je obećanje koje se ne može održati.
// KAD STIGNU: dodati redove „Količina" i „Rok" u isti popis.
const uvjeti = [
  {
    naslov: "Logo",
    tekst:
      "Treba mi u vektoru. U model ulazi kao krivulja, pa se iz obične slike mora precrtati — to je dodatan posao i rub nikad nije jednako oštar.",
  },
  {
    naslov: "Redoslijed",
    tekst:
      "Prvo jedan uzorak, ne sto. Kad sjedne — oblik, boje, logo — tek onda ide serija. Tako se greška plati jednom, a ne stotinu puta.",
  },
];

const Business = () => {
  const introRef = useReveal();
  const mrezaRef = useReveal();
  const nfcRef = useReveal();
  const uvjetiRef = useReveal();

  return (
    <section className="posao" id="biznis">
      <div ref={introRef} className="posao__intro">
        <p className="posao__eyebrow">Serije i suradnje</p>
        <h2>Za biznis</h2>
        <p className="posao__lead">
          Kad treba više od jednog komada. Suvenir s imenom mjesta, privjesak s
          tvojim logom, poklon koji gost odnese doma — u seriji, u tvojim
          bojama.
        </p>

        <ul className="posao__index">
          {publike.map((publika) => (
            <li key={publika.id}>
              <a href={`#${publika.id}`}>
                <span className="posao__index-num">{publika.num}</span>
                <span className="posao__index-ime">{publika.ime}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="posao__nota">
          Isti posao za sve tri strane — razlikuje se samo čije ime ide na
          komad.
        </p>
      </div>

      <div ref={mrezaRef} className="posao__mreza">
        {publike.map((publika) => (
          <article key={publika.id} id={publika.id} className="publika">
            <div className="publika__slika">
              <img src={publika.slika} alt={publika.alt} loading="lazy" decoding="async" />
            </div>
            <p className="publika__num">{publika.num}</p>
            <h3>{publika.ime}</h3>
            <p>{publika.tekst}</p>
          </article>
        ))}
      </div>

      {/* NFC stoji ovdje, a ne u Uslugama: ondje su osobni pokloni i
          nema tko to platiti. Ovdje je razlog za narudžbu — reklamni
          poklon koji nešto radi umjesto da samo stoji. Vrijedi za sve
          tri publike, kao i sve ostalo u sekciji. */}
      <div ref={nfcRef} className="posao__nfc">
        <div className="posao__nfc-slika">
          <img
            src="/biznis/04_nfc.webp"
            alt="NFC pločica s bakrenom zavojnicom položena na isprintani privjesak"
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="posao__nfc-tekst">
          <p className="posao__nfc-oznaka">Ako treba</p>
          <h3>NFC čip u komadu</h3>
          <p>
            Prisloniš telefon i otvori se što zadaš. Komad prestaje biti samo
            uspomena i postaje prečac do onoga što prodaješ.
          </p>

          <ul>
            <li>
              <strong>Otvara što god treba</strong> — stranicu, meni, cjenik,
              Google recenzije, kontakt ili WiFi.
            </li>
            <li>
              <strong>Bez aplikacije</strong> — noviji telefoni to čitaju sami,
              samo se prisloni.
            </li>
            <li>
              <strong>Bez baterije</strong> — čip nema svoje napajanje ni rok
              trajanja, radi od telefona koji ga čita.
            </li>
            <li>
              <strong>Ne vidi se i ne otpada</strong> — ulazi u komad dok se
              printa, nije naljepnica na poleđini.
            </li>
          </ul>

          <p className="posao__nfc-nota">
            Ide u gotovo sve što radim — privjesak, stalak, pločicu, suvenir.
            Reci kamo da vodi i to se namjesti prije slanja.
          </p>
        </div>
      </div>

      <div ref={uvjetiRef} className="posao__uvjeti">
        <div className="posao__uvjeti-tekst">
          <p className="posao__uvjeti-naslov">Prije nego pišeš</p>

          <dl className="posao__lista">
            {uvjeti.map((uvjet) => (
              <div key={uvjet.naslov}>
                <dt>{uvjet.naslov}</dt>
                <dd>{uvjet.tekst}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="posao__akcija">
          <p>
            Javi mi što ti treba, za koga je i koliko komada. Ako imaš logo,
            pošalji ga odmah — brže se dođe do uzorka.
          </p>

          <a
            className="posao__cta"
            href={contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <img src="/whatsapp_logo.svg" alt="" decoding="async" />
            Pošalji upit
          </a>
        </div>
      </div>
    </section>
  );
};

export default Business;
