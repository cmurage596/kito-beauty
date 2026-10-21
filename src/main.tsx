import { createRoot } from "react-dom/client";
import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import App from "./App.tsx";
import "./index.css";

// After a new deploy, an open tab may request page files that no longer exist.
// Reload once to pick up the new version instead of showing a broken page.
window.addEventListener("vite:preloadError", (event) => {
  const key = "annmed-reloaded-after-deploy";
  if (sessionStorage.getItem(key)) return;
  event.preventDefault();
  sessionStorage.setItem(key, "1");
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
