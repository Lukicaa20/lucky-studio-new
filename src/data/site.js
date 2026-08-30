// Jedini izvor istine za navigaciju i kontakt.
// Nav i Footer su prije držali vlastite kopije ovih podataka.

// Nav i Footer oboje čitaju ovaj popis, pa je dovoljno dodati sekciju
// ovdje.
export const sections = [
  { href: "#trgovina", label: "Trgovina" },
  { href: "#usluge", label: "Usluge" },
  { href: "#biznis", label: "Za biznis" },
  { href: "#iza-kulisa", label: "Iza kulisa" },
  { href: "#vjestine", label: "Vještine" },
  { href: "#kontakt", label: "Kontakt" },
];

const whatsappNumber = "385957446227";
const whatsappMessage = "Bok, zanima me izrada po narudžbi.";
const instagramHandle = "lucky_studio3d";
const email = "luckystudio3d@gmail.com";

export const contact = {
  whatsappHref: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  whatsappDisplay: "095 744 6227",
  instagramHandle,
  instagramHref: `https://www.instagram.com/${instagramHandle}/`,
  email,
  emailHref: `mailto:${email}`,
};

// Tri kanala, istim redoslijedom svugdje. WhatsApp je prvi jer je
// najkraći put do razgovora.
//
// Znakovi su službene siluete iz Simple Icons (putanje CC0), boje su
// službene boje tih servisa. Bojaju se CSS maskom preko .znak, isto
// kao znakovi alata u Vještinama — nijedan nije prebojan.
export const kanali = [
  {
    id: "whatsapp",
    ime: "WhatsApp",
    vrijednost: contact.whatsappDisplay,
    href: contact.whatsappHref,
    znak: "/kontakt/whatsapp.svg",
    boja: "#25d366",
    vanjski: true,
  },
  {
    id: "instagram",
    ime: "Instagram",
    vrijednost: `@${instagramHandle}`,
    href: contact.instagramHref,
    znak: "/kontakt/instagram.svg",
    boja: "#ff0069",
    vanjski: true,
  },
  {
    id: "email",
    ime: "Email",
    vrijednost: email,
    href: contact.emailHref,
    znak: "/kontakt/gmail.svg",
    boja: "#ea4335",
    vanjski: false,
  },
];
