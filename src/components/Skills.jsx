import useReveal from "../hooks/useReveal";

// Alati kojima se radi, svaki sa svojim znakom. Bili su podblok u
// „Iza kulisa", ali znak po alatu traži prostor koji podblok nema.
//
// Znakovi su monokromatske siluete u istom 24×24 okviru, obojene preko
// CSS maske u službenu boju svakog brenda. Logotip stoji da se kaže u
// čemu se radi — to je nominativna upotreba — i nije prebojan: svaki
// nosi svoju vlastitu boju, ne našu.
//
// Blender i Bambu Lab su službene siluete iz Simple Icons (putanje CC0).
// VS Code nema takvu — Microsoft ograničava preraspodjelu, pa tu stoji
// generički znak za uređivač koda u njihovoj plavoj.
const vjestine = [
  {
    ime: "Blender",
    uloga: "Modeliranje i renderi",
    tekst:
      "Sve na ovoj stranici prvo je nastalo ovdje. Modeli, renderi proizvoda, i karte staza koje slaže vlastiti addon.",
    znak: "/vjestine/blender.svg",
    boja: "#e87d0d",
  },
  {
    ime: "Bambu Studio",
    uloga: "Priprema za print",
    tekst:
      "Slicer. Tu se odlučuje hoće li dio stvarno ispasti — potpore, redoslijed slojeva, izmjene filamenta i koliko print traje.",
    znak: "/vjestine/bambu.svg",
    boja: "#00ae42",
  },
  {
    ime: "VS Code",
    uloga: "Skripte i ova stranica",
    tekst:
      "Renderi se pokreću iz Pythona, slike se konvertiraju skriptom, stranica se gradi ovdje. Ništa se ne radi ručno dvaput.",
    znak: "/vjestine/code.svg",
    boja: "#007acc",
  },
];

// Ni Claude ni Max nisu u popisu gore: ondje su programi kojima se
// modelira, priprema i piše. Ovo dvoje je zaključak — čime je stranica
// složena i na čemu je sve isprintano.
//
// Dvije zahvale na kraju, jedna uz drugu: ono čime je stranica složena
// i stroj bez kojeg ne bi bilo ni jednog isprintanog komada. Luka je
// tražio da stoje jedna nasuprot druge.
//
// Max nosi Bambuov znak jer je to Bambu Lab stroj — ista nominativna
// upotreba kao kod Bambu Studija u popisu gore. Znak se ne prebojava.
const zahvale = [
  {
    id: "claude",
    oznaka: "Uz pomoć",
    znak: "/vjestine/claude.svg",
    // #d97757 je blizu akcentu stranice (#ff8440). Namjerno se ne dira —
    // to je njegova službena boja.
    boja: "#d97757",
    ime: "Claude",
    // Granica stoji u prvoj rečenici namjerno. Bez nje cijeli blok čita
    // kao „stranicu je napravio AI", što nije istina i pojelo bi sve
    // ostalo na stranici.
    lead: "Odluke su moje, kod je njegov.",
    tekst:
      "Uz njega su nastale ova stranica, skripte koje u Blenderu namjeste svjetlo i kadar pa izrenderaju svaki dio proizvoda, i alat koji karte staza boja po stvarnoj pokrivenosti tla. Ja kažem što treba i što ne valja; on piše.",
  },
  {
    id: "max",
    oznaka: "I stroj",
    znak: "/vjestine/bambu.svg",
    boja: "#00ae42",
    ime: "Max",
    lead: "Bambu Lab A1. Kroz njega je prošlo sve što je gore.",
    // Dvanaest sati za pet litofanija je izmjereno, ne zaokruženo —
    // jedini broj u ovom bloku i zato jedini koji smije stajati.
    tekst:
      "Svaki suvenir, svaka karta i svaka pločica na ovoj stranici izašla je iz njega. Radi sam i dugo: pet litofanija iz Trgovine printalo se dvanaest sati u komadu. Da njega nema, ne bi bilo ni printa, ni ove stranice, ni razgovora uz koji je složena.",
    // Slika stiže kad Luka uslika Maxa. Dok je nema, blok stoji bez nje —
    // prazan ukrasni okvir je gori od teksta koji se drži sam.
    slika: null,
    alt: null,
  },
];

const Skills = () => {
  const introRef = useReveal();
  const mrezaRef = useReveal();
  const zahvalaRef = useReveal();

  return (
    <section className="vjestine" id="vjestine">
      <div ref={introRef} className="vjestine__intro">
        <p className="vjestine__eyebrow">Čime radim</p>
        <h2>Vještine</h2>
        <p className="vjestine__lead">
          Tri programa, jedan pomoćnik i jedan stroj. Ništa od gore ne
          postoji bez njih.
        </p>
      </div>

      <div ref={mrezaRef} className="vjestine__mreza">
        {vjestine.map((vjestina) => (
          <article key={vjestina.ime} className="vjestina">
            <span
              className="znak"
              style={{
                "--znak": `url(${vjestina.znak})`,
                "--boja": vjestina.boja,
              }}
              aria-hidden="true"
            />

            <div className="vjestina__tekst">
              <p className="vjestina__uloga">{vjestina.uloga}</p>
              <h3>{vjestina.ime}</h3>
              <p>{vjestina.tekst}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Luka je izričito tražio da ovo stoji, i da stoji zadnje.
          Dobilo je vlastiti naslov jer inače visi kao dodatak ispod
          mreže alata. Zahvala, ne reklama — nema pridjeva. */}
      <div ref={zahvalaRef} className="vjestine__zahvala">
        <div className="vjestine__zahvala-glava">
          <p className="vjestine__oznaka">I na kraju</p>
          <h3>Zahvale</h3>
          <p className="vjestine__zahvala-lead">
            Alat kojim je složeno i stroj na kojem je napravljeno.
          </p>
        </div>

        <div className="vjestine__zahvala-par">
          {zahvale.map((z) => (
            <div key={z.id} className="zahvala">
              <div className="zahvala__glava">
                <span
                  className="znak"
                  style={{ "--znak": `url(${z.znak})`, "--boja": z.boja }}
                  aria-hidden="true"
                />
                <div>
                  <p className="zahvala__oznaka">{z.oznaka}</p>
                  <h4>{z.ime}</h4>
                </div>
              </div>

              {z.slika ? (
                <img
                  className="zahvala__slika"
                  src={z.slika}
                  alt={z.alt}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}

              <p className="zahvala__lead">{z.lead}</p>
              <p className="zahvala__tekst">{z.tekst}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
