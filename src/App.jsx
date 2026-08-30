import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Services from "./components/Services";
import Business from "./components/Business";
import Studio from "./components/Studio";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

// Otkrivanje na scroll više nije ovdje — svaka sekcija ga zakači
// sama preko useReveal. Vidi src/hooks/useReveal.js.
//
// Sve sekcije idu od ruba do ruba i unutar sebe same vraćaju tekst u
// čitljiv stupac klasom .page-content. Zato ovdje više nema zajedničkog
// omotača — bio je ostatak od vremena kad je stranica bila jedan stupac.
//
// Kontakt sekcije nema: footer je preuzeo tu ulogu i nosi id #kontakt.
const App = () => {
  return (
    <div className="app-shell" id="top">
      <Nav />

      <main>
        <Hero />

        <Products />

        <Services />

        <Business />

        <Studio />

        <Skills />
      </main>

      <Footer />
    </div>
  );
};

export default App;
