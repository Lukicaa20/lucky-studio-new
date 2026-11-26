# Lucky Studio — web

Jednostranična prezentacija 3D-printanih proizvoda po narudžbi. React 19 + Vite 8,
SCSS. Sav tekst na stranici je hrvatski, kao i komentari u kodu.

Luka je završio Algebrin front-end tečaj i programirao ~3 godine — React/Vite mu je
poznat teren. Ne objašnjavaj osnove, objašnjavaj odluke.

## Posao iza stranice

Bez ovoga se pišu krivi tekstovi i predlažu krive sekcije.

**Luka radi sam.** Blender plus printer, sve od modela do isporuke.

**Jedini prihod koji stvarno teče je Pećinski park Grabovača** — suveniri (gušter,
siga, privjesak Samograda, medvjed/ris/vuk) i 3D karta staze. Odnos **raste**, nije
jednokratan. **Broj isporuka se ne spominje na stranici.**

**Privjesci za imenovane firme** postoje kao modeli (Apartmani Sandra, Autoservis,
Brod, Forport, Hepi, iDetailing, Lucky, Lulić transport, MI Pilana, Vaap). Scena sa
svima na okupu je `modeli/proizvodi/svi-privjesci/blend/start.blend`.

**Imena klijenata smiju na stranicu** — Luka je 28.8.2026. potvrdio da ima pravo.
Na stranici su tri (Apartmani Sandra, MI Pilana, VAAP), iz `web_privjesci.py`.
Ide **samo render vlastitog modela**; referentne fotografije i logotipi po mapama
projekata su tuđi materijal i ne idu nikamo.

**Dokazi rastu s brojem pošiljki i klijenata.** Zato je usko grlo fotografija i
render, ne kod. Kad negdje nedostaje slika, to je zato što posao još nije snimljen —
nemoj to pokrivati izmišljenim tekstom ni ukrasnim praznim okvirima.

### Tko je kupac

Sve tri publike u „Za biznis" su **namjerno ravnopravne**, i to nije neodlučnost.
Lukin razlog: **firma je vrata, kupac je potražnja.** Ako dobije firmu, kupac dolazi
na red; bez firme se nema gdje ni prodavati. Zato se ne specijalizira ni za turizam
ni za obrt, iako podaci zasad naginju turizmu.

### Kamo ovo ide

**Prema webshopu.** WhatsApp je trenutni put, ne odredište. Kad se predlaže struktura
podataka o proizvodima, računaj na to — cijene, varijante, zalihe će zatrebati, a
`scripts/sync-products.mjs` (`.blend` → podaci stranice) je zamišljen kao taj most.
Nemoj graditi webshop dok se ne kaže, ali nemoj ni raditi odluke koje ga zatvaraju.

## Pokretanje i provjera

**Luka sam drži dev server na portu 5174.** Ne pokreći vlastiti — ni Bashom ni
preview alatom. `.claude/launch.json` je namješten da se samo zakači, bez pokretanja
procesa. Vite uzme prvi slobodan port, pa ako 5174 nije slobodan zna odlutati na
5173 — provjeri prije nego zaključiš da server ne radi.

Ako server ne radi, traži Luku da ga upali umjesto da dižeš svoj na drugom portu —
inače se nakupe zombi serveri po 5173, 5175 i dalje.

Preview pane u ovoj postavci **nema rendering ni event petlju**: screenshotovi
istječu, `IntersectionObserver` nikad ne okine (pa `useReveal` sve drži na
`opacity: 0`), `scroll` događaji se ne emitiraju, a `scrollTo` radi samo s
`behavior: "auto"`. Geometrija i izračunati stilovi su točni. Zato se provjerava
**mjerenjem u stranici** — `getBoundingClientRect`, računanje WCAG omjera iz
izračunatih boja — a ne okom. Ono što ovisi o scrollu ili otkrivanju ne proglašavaj
pokvarenim iz ovog panea; reproduciraj logiku ručno i reci Luki da klikne sam.

**Karusele, reveal i scroll nitko još nije vidio kako rade.** Prije nego stranica ode
uživo, Luka to mora proklikati sam.

## Gdje stranica živi

Uživo: **https://lucky-studio-3d.vercel.app**, iz repoa
`Lukicaa20/lucky-studio-new`, grana `main`. Svaki push na `main` sam pokreće
deploy — nema CLI koraka.

**Izmjene idu na novu granu, a na `main` tek kroz pull request kad Luka kaže da
valja (26. 11. 2026.).** Push na `main` je odmah uživo, pa main nije mjesto za probu.
Granu Luka gleda na stranici Web u OS-u (pregled, lokalno na 5174), pa tek onda PR.

**`lucky-studio.vercel.app` je STARA stranica**, zaseban Vercel projekt koji nije
zamijenjen. Ne mjeriti na njoj i ne upisivati je u `og:url` — jednom sam po njoj
provjeravao deploy i zaključio da nije prošao, a bio je, samo na drugoj adresi.

## Struktura

Redoslijed sekcija: **Hero → Trgovina → Usluge → Za biznis → Iza kulisa → Vještine →
footer (`#kontakt`)**.

**„Iza kulisa" (`Studio.jsx`, `#iza-kulisa`) JEST sekcija „S kim radim"** — nadnaslov
je „Iza kulisa", naslov „S kim radim". U njoj je Grabovača: znak, što se za njih radi
i poveznica na njihovu stranicu. Ne raditi drugu sekciju za partnere; jednom sam je
napravio zato što sam gledao samo popis iznad i previdio da već postoji.

- Sve sekcije idu **od ruba do ruba** i unutar sebe same vraćaju tekst u čitljiv
  stupac klasom `.page-content` (72rem). U `App.jsx` nema zajedničkog omotača.
- **Kontakt sekcije nema** — footer ju je preuzeo i nosi `id="kontakt"`.
- `src/data/site.js` — jedini izvor istine za navigaciju i kontakt. Nav i Footer
  oboje čitaju odavde. Tu je i `kanali` (WhatsApp → Instagram → Email, uvijek tim
  redom) sa znakom i službenom bojom svakog servisa.
- `src/styles/base/_tokens.scss` — jedino mjesto gdje se definiraju boje, razmaci,
  radijusi, trajanja. **Ako vrijednost nije tu, nema je.** Nema hardkodiranih boja
  u komponentama. Iznimka su **službene boje brendova** (alati, kanali) — one žive
  uz podatke jer pripadaju tuđem brendu, ne našem sustavu.
- `src/hooks/useReveal.js` — otkrivanje na scroll, po elementu. Svaka sekcija ga
  zakači sama.
- `.znak` (u `_layout.scss`) — kutija s logotipom. `--znak` i `--boja` se postavljaju
  na **roditelja**, nikad na sam `.znak`: custom properties idu samo naniže.
- Slike: u repo ulaze samo WebP verzije, u `public/<sekcija>/`, preko
  `node scripts/convert-renders.mjs`. Izvori su u `render/` proizvoda u
  `modeli/proizvodi/`, i renderi i fotke s mobitela (litofanija je u
  `litofani/render/web-litofanija/`). Fotke su jedini primjerak: ulaze kroz
  `_novo/` u korijenu i razvrstaju se u `render/` proizvoda, preimenovane u
  ime slajda na koji idu.
- **Traka carousela reže slike i to puno.** Slajd ima fiksnu visinu a širinu po
  rasporedu, pa mu omjer ide od **0,59** (768–1024 px, traka je uski stupac uz
  tekst) do **1,60** (600–767 px i preko 1900). Od slike 4:5 zajamčeno ostane
  samo **73% širine i 50% visine** oko sredine. Kadrira se na to, ne na cijelu
  sliku. Višak crnine se ne vidi jer se rubovi maskom stapaju s podlogom;
  odrezan rub se vidi odmah. Mobilne fotke su 4:3 pejzaž, pa im ostane
  samo **44% širine** — zato se u `convert-renders.mjs` obrezuju na 4:5
  oko motiva. Kadar kojem je širina sam sadržaj (red predmeta) ne obrezuje
  se nego dobije `fit: "contain"` na slajdu.
- **„Svadba i krštenje" je jedna usluga, ne dvije** (`Services.jsx`, `#svadba`).
  Proizvod je isti — mini litofanija, po komad za gosta — pa bi drugi unos bio
  isti tekst dvaput. Krštenje mora ostati u naslovu: roditelj koji skenira
  stranicu ne pretpostavlja da se „Svadba" odnosi i na njega.
- **Fotografije na svijetloj podlozi trebaju `svijetla: true` na slajdu.** Scrim
  karusela pretpostavlja da je slika pri dnu tamna (renderi jesu); dnevna fotka
  na svijetlom stolu obori natpis na ~2:1. Zastavica diže gradijent i vrati ga
  preko 5:1. Provjeriti mjerenjem, ne okom.
- **Nikad ne počinji `id` znamenkom** — `#3d-staze` je bio nevaljan CSS selektor i
  rušio je svaki `querySelector`.

Komentari u kodu objašnjavaju **zašto**, ne što. Kad mijenjaš nešto što komentar
opravdava, ili poštuj razlog ili prepiši komentar — nemoj ga ostaviti da laže.

## Tuđi logotipi

Službene siluete iz Simple Icons (putanje CC0), svaka u **svojoj** boji. Koriste se
nominativno — da se kaže u čemu se radi i kako se javiti. **Nikad se ne prebojaju.**
Za VS Code nema takve siluete (Microsoft ograničava preraspodjelu), pa tamo stoji
generički znak za uređivač koda.

## Definicija gotovog

Ne javljaj da je gotovo dok sve ovo ne stoji:

1. **Provjereno u pregledniku**, ne samo u kodu. Desktop i 375px. Konzola bez
   grešaka. Screenshot uz odgovor kad se mijenjao izgled.
2. **Tekst je kratak.** Manje riječi nego što ti se čini da treba. Nema nabrajanja
   redom — slika ionako pokazuje sve, rečenica treba prizvati stvar, ne raditi
   inventuru.
3. **Naslov kaže što je stvar, ne doziva je.** „Zid koji dijete prepozna" je pao
   jer se iz njega nije vidjelo što se nudi; zamijenilo ga je „Uređivanje dječjih
   soba". Isti test vrijedi za svaki novi naslov.
4. **Trgovina i Usluge dijele isti raspored** — trake preko cijele širine, slika
   do ruba, tekst u 34rem. Razlikuju se **podlogom**: trgovina je tamna, usluge
   su izvrnute u svijetlo. Ne izmišljaj im različitu geometriju; probao sam i
   Luka je odbacio.
5. **Nema izmišljenih brojki.** Cijene, rokovi, mjere — samo ono što je stvarno
   izmjereno ili što je Luka rekao. Za „Za biznis" još nedostaju minimalna serija,
   rok i politika uzorka; dok ih nema, tih redaka nema.
   **Odlučene cijene: Zid rekorda 49 €** (osnovni model — cijela ploča od 86
   dijelova, bira se samo ime i tri vježbe) **i 3D staze 30 €** (sva tri komada).
   **Obje s dostavom u Hrvatskoj** — to ide uz iznos, jer cijena na webu bez te
   napomene čita kao dostavljena. Litofanija cijenu nema, pa joj polje `cijena`
   ne postoji: ne stavljati „na upit" ni prazan okvir.
   Karta je jedini proizvod s dizajnerskim radom po narudžbi (svaka je druga
   planina) a jeftinija je od ploče kojoj se mijenja samo ime — Luka je na to
   upozoren i odlučio tako. Ne otvarati ponovno.
6. **Tokeni, ne magične vrijednosti.** Nova boja ili razmak ide prvo u `_tokens.scss`.
7. **Pristupačnost:** smislen `alt` na svakoj slici, `prefers-reduced-motion`
   poštovan, fokus vidljiv, kontrast izmjeren (AA), dodirne mete ≥44px.
   Na svijetloj podlozi alfe nisu zrcalne tamnima — ispod ~0.58 sitan tekst pada.

Motivi iz pop-kulture (superjunaci, klubovi, igrice): crtaju se tako da se žanr
prepozna — pauk, šišmiš, maska s ušima, broj deset — bez preslikavanja zaštićenog
crteža. To je namjerno i dovoljno; ne stišavaj se dalje od toga.

## Kad Luka kaže „redizajniraj"

Traži da se razlika **vidi na prvi pogled**. Pristojan, fin, polovičan potez čita
kao da nisi ništa napravio — to se već dogodilo dvaput. Radije prejako pa povuci
nazad, nego suptilno pa opet ispočetka.

## Radni tok

Luka radi **preletom pa doradom**: prvo cijela stranica od početka do kraja, zatim
jedno po jedno. U preletu ne poliraj; u doradi ne širi opseg.

Kad se dogovori nešto što vrijedi i sutra, upiši ga ovdje — inače nestane s
razgovorom.

## Pokaži prije nego primijeniš

Kod novih rendera i novih vizualnih smjerova Luka želi vidjeti materijal **prije**
nego ode na stranicu. Uslikaj / složi, daj mu da pogleda, pa tek onda mijenjaj web.
