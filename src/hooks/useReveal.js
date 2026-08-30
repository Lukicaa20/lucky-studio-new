import { useLayoutEffect, useRef } from "react";

// Otkrivanje na scroll, po elementu. Prije je ovo živjelo u App.jsx
// kao document.querySelectorAll nad cijelim dokumentom, pa je hvatalo
// samo ono što postoji u trenutku mounta.
//
// useLayoutEffect, ne useEffect: klasa se mora postaviti prije nego
// browser oboji prvi frame. S useEffect element bljesne vidljiv pa
// tek onda padne na opacity 0.
//
// Klasa se dodaje iz JS-a namjerno — ako JS ne prođe, sadržaj ostaje
// vidljiv umjesto da zauvijek visi na opacity 0.
const useReveal = () => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    element.classList.add("reveal-on-scroll");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.18,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      element.classList.remove("reveal-on-scroll", "is-visible");
    };
  }, []);

  return ref;
};

export default useReveal;
