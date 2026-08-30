import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fontovi idu iz node_modulesa, ne s Google CDN-a: self-hostano znači
// da IP adrese posjetitelja ne odlaze Googleu, što je za .hr stranicu
// bitno zbog GDPR-a. Svaki fajl nosi latin i latin-ext subsetove s
// unicode-range, pa browser povuče naše č/ć/ž/š/đ samo kad zatrebaju.
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";

import App from "./App.jsx";
import "./styles/main.scss";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
