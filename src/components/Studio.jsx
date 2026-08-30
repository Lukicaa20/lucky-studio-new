import useReveal from "../hooks/useReveal";

// Zatvara priču o suradnji. Alati su se odselili u vlastitu sekciju
// (Skills.jsx) jer svaki dobiva sliku, a za to podblok nema prostora.
// Ovdje je ostala samo Grabovača — jedna stvarna suradnja, pa stoji
// sama umjesto da bude stavka u popisu.
const Studio = () => {
  const introRef = useReveal();
  const partnerRef = useReveal();

  return (
    <section className="studio" id="iza-kulisa">
      <div ref={introRef} className="studio__intro">
        <p className="studio__eyebrow">Iza kulisa</p>
        <h2>S kim radim</h2>
        {/* Kaže po čemu netko dolazi u ovu sekciju, a ne koliko ih je.
            Prije je ovdje stajalo „zasad jedno ime" pa „jedan naručitelj" —
            oboje broji, a broj se mijenja i tako napisano zvuči kao
            ispričavanje. Ovako redak vrijedi i kad ih bude pet. */}
        <p className="studio__lead">Suradnje koje traju dulje od jedne narudžbe.</p>
      </div>

      <div ref={partnerRef} className="studio__partner">
        <p className="studio__oznaka">Suradnja</p>

        {/* Njihov znak, prozirni PNG sa slovima u bijelom obrubu — stoji
            ravno na podlozi, bez okvira i bez pozadine. Izmjere su na
            slici da raspored ne poskoči dok se učitava. */}
        <img
          className="studio__partner-znak"
          src="/grabovaca.webp"
          alt="Logotip Pećinskog parka Grabovača — kula na zelenom brežuljku iznad natpisa"
          width="900"
          height="600"
          loading="lazy"
          decoding="async"
        />

        <h3>Pećinski park Grabovača</h3>
        <p className="studio__partner-tekst">
          Za park radim suvenire — gušter, siga, privjesak Samograda i tri
          velike zvijeri: medvjed, ris i vuk. Uz njih ide i 3D karta staze.
        </p>
        <p className="studio__partner-nota">
          Isporuke idu od travnja, u serijama, kroz cijelu sezonu.
        </p>
        {/* Podaci provjereni na njihovoj stranici, ne prepisani po sjećanju. */}
        <a
          className="studio__partner-veza"
          href="https://pp-grabovaca.hr/"
          target="_blank"
          rel="noreferrer"
        >
          Perušić · pp-grabovaca.hr
        </a>
      </div>
    </section>
  );
};

export default Studio;
