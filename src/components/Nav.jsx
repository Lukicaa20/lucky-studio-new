import { useEffect, useRef, useState } from "react";
import { kanali, sections } from "../data/site";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Izvedeno iz popisa, ne zapisano ručno — inače ostane pokazivati
  // na sekciju koja je u međuvremenu maknuta.
  const [activeHref, setActiveHref] = useState(sections[0].href);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const elements = sections
      .map((section) => document.querySelector(section.href))
      .filter(Boolean);

    if (!elements.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveHref(`#${visibleEntries[0].target.id}`);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.5, 0.7],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setIsScrolled(false);
        return;
      }

      setIsScrolled(window.scrollY > 32);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Izbornik je i na desktopu plutajuća ploča, pa mora nestati na klik
  // izvan sebe — na mobitelu ga je zatvarao sam odabir sekcije.
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((current) => !current);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="site-header">
      <nav
        className={`site-nav ${isScrolled ? "is-scrolled" : ""}`}
        aria-label="Primary"
        ref={navRef}
      >
        <a className="site-brand" href="#top" aria-label="Lucky Studio home">
          <img
            src="/logo2.png"
            alt="Lucky Studio logo"
            className="site-brand__logo"
            width="500"
            height="500"
            decoding="async"
          />
        </a>

        {/* Kanali stoje vani na svakoj širini, sekcije idu u izbornik:
            javljanje je jedina radnja koja se traži sa svake točke
            stranice, a popis sekcija je pomoć u snalaženju. */}
        <ul className="site-nav__kanali">
          {kanali.map((kanal) => (
            <li key={kanal.id}>
              {/* --boja i --znak stoje na poveznici, ne na .znak:
                  custom properties idu samo naniže. */}
              <a
                className="site-nav__kanal"
                href={kanal.href}
                aria-label={kanal.ime}
                title={kanal.ime}
                style={{
                  "--znak": `url(${kanal.znak})`,
                  "--boja": kanal.boja,
                }}
                {...(kanal.vanjski
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <span className="znak" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`site-nav__toggle ${isOpen ? "is-open" : ""}`}
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          aria-label="Izbornik"
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`site-nav__links ${isOpen ? "is-open" : ""}`} id="primary-menu">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className={`site-nav__link ${activeHref === section.href ? "is-active" : ""}`}
              aria-current={activeHref === section.href ? "page" : undefined}
              onClick={closeMenu}
            >
              {section.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Nav;
