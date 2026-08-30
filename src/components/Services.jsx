import useReveal from "../hooks/useReveal";
import Carousel from "./Carousel";

// Usluge stoje odmah iza Trgovine jer odgovaraju na drugo pitanje.
// Trgovina je ono što već postoji i samo se personalizira; ovdje posao
// kreće od tuđe sobe ili tuđeg datuma, pa svaka usluga mora
// reći i kako se dolazi do rezultata, ne samo što je rezultat.
//
// Raspored je isti kao u Trgovini — traka, slika do ruba, tekst u
// 34rem. Sekcije se razlikuju podlogom, ne geometrijom.
//
// Ovdje su ostale samo dvije usluge, obje pokloni pojedincu. Serije za
// firme su se odselile u vlastitu sekciju (Business.jsx) jer im je
// publika druga: ne bira poklon nego traži rok, količinu i cijenu.
//
// Namjerno bez brojki, cijena i rokova: nijedna usluga još nije
// odrađena, pa bi svaka takva brojka ovdje bila izmišljena.
const services = [
  {
    id: "djecja-soba",
    // Naslov je namjerno doslovan, ne slikovit: „Zid koji dijete prepozna"
    // je zvučalo dobro, ali se iz njega nije dalo pogoditi što se nudi.
    // Oznaka je zato „Za dom", ne „Dječja soba" — inače bi ponavljala naslov.
    label: "Za dom",
    title: "Uređivanje dječjih soba",
    hook: "Ono što gleda cijeli dan, na zidu.",
    // Karusel po kategorijama: jedan lik po slici, u punoj visini.
    // Prije je bilo dvanaest sitnih motiva u rešetci — lik se čita s
    // veće udaljenosti i odmah kaže o čemu je riječ.
    //
    // Likovi su izmišljeni. Prepoznaje se žanr — plašt i maska, dres s
    // desetkom, pikselni raster, šešir i brada, gitara — bez ijedne crte
    // nečijeg lika. Slike su iz likovi.py uz Blender projekt.
    //
    // Opisi aluzijama dozivaju one najpoznatije, jer se usluga i prodaje
    // po njima. Nijedno ime i nijedan znak se ne spominju: aluzija u
    // rečenici je jedno, obećanje da će se isprintati tuđi zaštićeni
    // znak je nešto sasvim drugo.
    slides: [
      {
        src: "/usluge/lik_01_superjunaci.webp",
        alt: "Izmišljeni superjunak od plosnatih dijelova: plašt, maska s prorezima za oči, romb s munjom na prsima, pojas, rukavice i čizme",
        natpis: "Superjunaci",
        caption:
          "Onaj koji se penje po zidovima, onaj sa štitom, onaj s čekićem. Znak na prsima ide po dogovoru — može i onaj koji zasad postoji samo u njegovoj glavi.",
      },
      {
        src: "/usluge/lik_02_klubovi.webp",
        alt: "Izmišljeni nogometaš: crveni dres s bijelim brojem deset, plave hlačice, bijele čarape, žute kopačke i lopta uz nogu",
        natpis: "Klubovi",
        caption:
          "Dres u bojama njegovog kluba, ime i broj na leđima, lopta uz nogu. Desetka je i dalje najtraženija.",
      },
      {
        src: "/usluge/lik_03_igrice.webp",
        alt: "Izmišljeni lik iz igrica, sav od kvadrata: žuta glava s dva kvadratna oka, zeleni trup, plave noge i pikselno srce pokraj glave",
        natpis: "Igrice",
        caption:
          "Kockasti svijet u kojem se kopa, žuti koji jede točkice, vodoinstalater. Ono što se prepozna iz dva poteza.",
      },
      {
        src: "/usluge/lik_04_filmovi.webp",
        alt: "Izmišljeni čarobnjak: ljubičasti šešir sa širokim obodom, bijela brada, dugi ogrtač i štap sa žutom zvijezdom",
        natpis: "Filmovi i serije",
        caption:
          "Čarobnjak sa štapom, svemirski mačevi, prsten koji se nosi preko pola svijeta. Bira se jedan svijet, ne svi odjednom.",
      },
      {
        src: "/usluge/lik_05_bend.webp",
        alt: "Izmišljeni svirač: tirkizna majica, ljubičasta kosa, crvena gitara s narančastim vratom preko prsa",
        natpis: "Bendovi",
        caption:
          "Električna gitara, bubnjevi, mikrofon na stalku. Za bend koji sluša — ili onaj koji tek slaže s ekipom u garaži.",
      },
    ],
    what:
      "Motivi se modeliraju i printaju u više boja, pa se slože na zid. " +
      "Superjunak, dres s imenom i brojem, grb kluba, lik iz igrice. " +
      "Za razliku od naljepnice ima debljinu i baca sjenu.",
    oznake: [
      "Superjunaci",
      "Nogometaši",
      "Grbovi klubova",
      "Likovi iz igrica",
      "Ime i broj",
    ],
    kako:
      "Pošalješ fotografiju zida i kažeš što dijete voli. Raspored složim u " +
      "Blenderu i pokažem ga prije nego išta ode u print.",
    nota: {
      tekst:
        "Ovo su primjeri oblika, ne katalog iz kojeg se bira. Što točno ide " +
        "na zid dogovorimo prije printa.",
    },
  },
  {
    id: "svadba",
    // Jedan unos za oba povoda, ne dva. Proizvod je doslovno isti —
    // mini litofanija, po komad za gosta — pa bi drugi unos bio isti
    // tekst dvaput. Krštenje mora biti u naslovu jer roditelj koji
    // skenira stranicu ne pretpostavlja da se „Svadba" odnosi i na
    // njega.
    label: "Svadba i krštenje",
    title: "Poklon koji gosti odnesu doma",
    hook: "Slika s vašeg dana koja se pojavi tek pod svjetlom.",
    // Obje pločice na slikama su stvarne, isprintane — lijevo krštenje,
    // desno svadba. Isti par, ugašen pa upaljen.
    slides: [
      {
        src: "/svadbe/01_ugaseno.webp",
        svijetla: true,
        alt: "Dvije bijele pločice na stolu po dnevnom svjetlu, s jedva vidljivim reljefom",
        natpis: "Ugašeno",
        caption:
          "Danju su to bijele pločice. Reljef se nazire, slika ne — krštenje lijevo, svadba desno.",
      },
      {
        src: "/svadbe/02_upaljeno.webp",
        svijetla: true,
        alt: "Iste dvije pločice ispred stolne lampe: lijevo prizor krštenja, desno mladenci koji hodaju držeći se za ruke",
        natpis: "Upaljeno",
        caption:
          "Isti par, ista pozicija, obična stolna lampa iza. Toliko treba da slika izađe van.",
      },
    ],
    what:
      "Mini litofanija s vašom fotografijom: na dnevnom svjetlu bijela " +
      "pločica, uz svjetlo se pojavi slika. Stane u dlan i ide po komadu " +
      "za svakog gosta — na svadbi i na krštenju jednako.",
    oznake: [
      "Vaša fotografija",
      "Imena i datum",
      "Po komadu za gosta",
      "Može i pozivnica",
    ],
    kako:
      "Pošalješ fotografiju i broj gostiju. Prvi komad ide na provjeru — " +
      "litofanija živi od kontrasta, pa se na jednom vidi hoće li slika " +
      "raditi prije cijele serije.",
    nota: {
      tekst:
        "Pozivnica je izvediva, ali poklon ima prednost: pozivnicu se pogleda " +
        "jednom, litofanija ostane na polici.",
      link: { href: "#litofanija", label: "Kako litofanija radi" },
    },
  },
];

// Ista građa kao Product u trgovini: medijski stupac koji dodiruje rub
// ekrana i tekst koji se vraća u čitljivu širinu. Usluge su prije imale
// vlastiti raspored (broj u marginu, stupci 5/7), ali ga je Luka odbacio
// — sekcije se razlikuju po podlozi, ne po rasporedu.
const Usluga = ({ service, index }) => {
  const revealRef = useReveal();

  const klase = [
    "usluga",
    service.slides ? "" : "usluga--bez-slike",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article ref={revealRef} className={klase} id={service.id}>
      {/* Svadba još nema nijednu fotografiju. Prazan crtkani okvir kao u
          trgovini ovdje ne ide — od dvije trake jedna bi bila prazna
          kutija. Bez slike se traka stisne u jedan stupac. */}
      {service.slides ? (
        <div className="usluga__media">
          <Carousel
            slides={service.slides}
            label={`Motivi — ${service.title}`}
          />
        </div>
      ) : null}

      <div className="usluga__text">
        <div className="usluga__head">
          <p className="usluga__label">{service.label}</p>
          <div className="usluga__headline">
            <span className="usluga__broj">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{service.title}</h3>
          </div>
          <p className="usluga__hook">{service.hook}</p>
        </div>

        <dl className="usluga__facts">
          <div>
            <dt>Što je</dt>
            <dd>{service.what}</dd>
          </div>
          <div>
            <dt>Kako ide</dt>
            <dd>{service.kako}</dd>
          </div>
        </dl>

        <ul className="usluga__oznake">
          {service.oznake.map((oznaka) => (
            <li key={oznaka}>{oznaka}</li>
          ))}
        </ul>

        {service.nota ? (
          <p className="usluga__nota">
            {service.nota.tekst}
            {service.nota.link ? (
              <>
                {" "}
                <a href={service.nota.link.href}>{service.nota.link.label}</a>
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </article>
  );
};

const Services = () => {
  const revealRef = useReveal();

  return (
    <section className="services" id="usluge">
      {/* Ulaz u usluge stoji na istoj visini kao ulaz u trgovinu i nosi
          isti popis — dvije sekcije su dva jednakovrijedna smjera, ne
          glavna i sporedna. Razlika je u boji: ovdje je nema. */}
      <div ref={revealRef} className="services__intro">
        <p className="services__eyebrow">Nije s police</p>
        <h2>Usluge</h2>
        <p className="services__lead">
          Trgovina je ono što već postoji i samo dobije tvoje ime. Ovdje posao
          kreće od tvoje sobe ili tvog datuma — prvo se dogovori,
          pa modelira, pa isprinta.
        </p>

        <ul className="services__index">
          {services.map((service, index) => (
            <li key={service.id}>
              <a href={`#${service.id}`}>
                <span className="services__index-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="services__index-ime">{service.title}</span>
                <span className="services__index-tag">{service.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Jedan redak, kao nota u trgovini — dva bi razvukla uvod i
            visine se više ne bi poklapale. */}
        <p className="services__nota">
          Sve kreće od razgovora — dogovor prvo, model tek onda.
        </p>
      </div>

      {services.map((service, index) => (
        <Usluga key={service.id} service={service} index={index} />
      ))}
    </section>
  );
};

export default Services;
