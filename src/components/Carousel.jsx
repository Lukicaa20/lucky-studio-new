import { useEffect, useRef, useState } from "react";

// Karusel na native scroll-snapu. Nema biblioteke i nema ručnog
// praćenja dodira — swipe, inercija i trackpad dolaze od preglednika.
// JS radi samo dvije stvari: zna koji je slajd aktivan (IntersectionObserver
// nad trakom kao rootom) i pomiče traku na klik.
const Carousel = ({ slides, label }) => {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  // Aktivni slajd se računa iz pozicije scrolla, a ne IntersectionObserverom.
  // IO s trakom kao rootom svejedno računa presjek kroz viewport, pa dok je
  // karusel ispod preloma ne javlja ništa — a i inače ovisi o tome da
  // preglednik uopće slaže frameove. Ovako je determinističko: koji je slajd
  // najbliži sredini vidljivog dijela trake, taj je aktivan.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return undefined;
    }

    const update = () => {
      const items = track.querySelectorAll(".carousel__slide");

      if (!items.length) {
        return;
      }

      const centar = track.scrollLeft + track.clientWidth / 2;
      let najblizi = 0;
      let najmanja = Infinity;

      items.forEach((item, index) => {
        const sredina = item.offsetLeft - track.offsetLeft + item.offsetWidth / 2;
        const udaljenost = Math.abs(sredina - centar);

        if (udaljenost < najmanja) {
          najmanja = udaljenost;
          najblizi = index;
        }
      });

      setActive(najblizi);
    };

    // Bez rAF throttlea namjerno: posao je osam usporedbi po događaju,
    // a rAF ne okida pouzdano u svakom okruženju.
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [slides.length]);

  const goTo = (index) => {
    const track = trackRef.current;
    const slide = track?.querySelector(`[data-index="${index}"]`);

    if (!slide) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const zadnji = slides.length - 1;
  const trenutni = slides[active];

  return (
    <div className="carousel" role="group" aria-roledescription="karusel" aria-label={label}>
      <div className="carousel__viewport">
        <ul className="carousel__track" ref={trackRef}>
          {slides.map((slide, index) => (
            <li
              key={slide.src}
              className={[
                "carousel__slide",
                slide.fit === "contain" ? "carousel__slide--contain" : "",
                slide.svijetla ? "carousel__slide--svijetlo" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              data-index={index}
              role="group"
              aria-roledescription="slajd"
              aria-label={`${index + 1} od ${slides.length}: ${slide.natpis}`}
            >
              {/* Slika ima svoj omotač jer se na njega vješa maska koja
                  mekša rubove. Tekst je izvan njega — inače bi maska
                  progutala i natpis. */}
              <div className="carousel__media">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width="1080"
                  height="1350"
                  // Prvi slajd je jedini odmah vidljiv.
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>

              <div className="carousel__tekst">
                <p className="carousel__natpis">{slide.natpis}</p>
                <p className="carousel__opis">{slide.caption}</p>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="carousel__nav carousel__nav--prev"
          onClick={() => goTo(Math.max(0, active - 1))}
          disabled={active === 0}
          aria-label="Prethodna slika"
        >
          <span aria-hidden="true">←</span>
        </button>

        <button
          type="button"
          className="carousel__nav carousel__nav--next"
          onClick={() => goTo(Math.min(zadnji, active + 1))}
          disabled={active === zadnji}
          aria-label="Sljedeća slika"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Natpis i opis sad stoje preko slike, pa su u DOM-u svi odjednom.
          Čitač ekrana zato i dalje treba jedno mjesto koje javi što je
          trenutno u kadru — vidljivo ga nema, live region ostaje. */}
      <p className="carousel__zivo" aria-live="polite">
        {`${active + 1} od ${slides.length}: ${trenutni.natpis} — ${trenutni.caption}`}
      </p>

      {/* Jedna slika ne treba navigaciju — točkice bi bile samo šum. */}
      {slides.length > 1 ? (
        <div className="carousel__dots">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={`carousel__dot ${index === active ? "is-active" : ""}`}
              onClick={() => goTo(index)}
              aria-label={`Slika ${index + 1}: ${slide.natpis}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default Carousel;
