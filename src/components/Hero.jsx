import useReveal from "../hooks/useReveal";
import { contact } from "../data/site";

const Hero = () => {
  const revealRef = useReveal();

  return (
    <section className="hero-intro">
      <div ref={revealRef} className="hero-intro__content page-content">
        {/* Kopija sjedi u desnoj praznini rendera. Lijeva polovica ima
            vlastiti reljefni natpis na ploči — tekst preko toga bila bi
            dva tipografska sloja jedan na drugom. */}
        <div className="hero-intro__copy">
          <p className="hero-intro__eyebrow">Lucky Studio</p>

          <h1>Od tvoje priče do predmeta u ruci.</h1>

          <p className="hero-intro__lead">
            PR ploče, litofanije i 3D karte staza — modelirano u Blenderu,
            isprintano i dovršeno kod nas.
          </p>

          <div className="hero-intro__actions">
            <a
              className="hero-intro__cta"
              href={contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <img src="/whatsapp_logo.svg" alt="" decoding="async" />
              Piši na WhatsApp
            </a>

            <a className="hero-intro__jump" href="#trgovina">
              Uđi u trgovinu
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
