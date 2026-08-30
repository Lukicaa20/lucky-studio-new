import { kanali, sections } from "../data/site";

// Footer je ujedno i kontakt sekcije — zasebne više nema, pa nosi
// id #kontakt na koji vodi navigacija.
//
// Zato ide zaključak pa kanali: netko tko je doscrollao do dna prošao
// je sve i treba mu rečenica koja zatvara, a onda način da se javi.
// Popis sekcija je ispod toga, kao pomoć a ne kao glavna stvar.
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="kontakt">
      <div className="site-footer__inner page-content">
        <div className="site-footer__zavrsetak">
          <p className="site-footer__oznaka">Ostalo je samo jedno</p>
          <h2>Javi se</h2>
          <p>
            Ako te nešto od gore zanima, ili imaš ideju koje na ovoj stranici
            nema — pošalji poruku. Ne treba ti gotov nacrt; dovoljna je slika,
            skica ili rečenica što bi htio.
          </p>
        </div>

        <ul className="site-footer__kanali">
          {kanali.map((kanal) => (
            <li key={kanal.id}>
              {/* --boja i --znak stoje na poveznici, ne na .znak: odatle
                  se naslijede u znak, a rub poveznice ih može čitati.
                  Obrnuto ne ide — custom properties idu samo naniže. */}
              <a
                className="kanal"
                href={kanal.href}
                style={{
                  "--znak": `url(${kanal.znak})`,
                  "--boja": kanal.boja,
                }}
                {...(kanal.vanjski
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <span className="znak" aria-hidden="true" />

                <span className="kanal__tekst">
                  <span className="kanal__ime">{kanal.ime}</span>
                  <span className="kanal__vrijednost">{kanal.vrijednost}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="site-footer__donji">
          <div className="site-footer__brand">
            <img
              src="/logo2.png"
              alt="Lucky Studio"
              className="site-footer__logo"
              width="500"
              height="500"
              loading="lazy"
              decoding="async"
            />
            <p>Personalizirani 3D print — od ideje do gotovog komada.</p>
          </div>

          <nav className="site-footer__nav" aria-label="Podnožje">
            <p className="site-footer__heading">Stranica</p>
            <ul>
              {sections.map((section) => (
                <li key={section.href}>
                  <a href={section.href}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="site-footer__base">
        <div className="page-content">
          <p>© {year} Lucky Studio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
