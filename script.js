const toggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
if (toggle && mobileMenu) {
  toggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));
  document.querySelectorAll(".mobile-menu a").forEach((link) => link.addEventListener("click", () => mobileMenu.classList.remove("open")));
}
if (!document.querySelector(".whatsapp")) {
  const whatsapp = document.createElement("a");
  whatsapp.className = "whatsapp";
  whatsapp.href = "https://wa.me/33708261306?text=Bonjour%20Trimix%20IPTV%2C%20je%20souhaite%20obtenir%20des%20informations.";
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener";
  whatsapp.ariaLabel = "Ouvrir WhatsApp";
  whatsapp.title = "Ouvrir WhatsApp";
  whatsapp.innerHTML = "◔<span>WhatsApp</span>";
  document.body.appendChild(whatsapp);
}

const footer = document.querySelector("footer");
if (footer && !footer.querySelector(".app-downloads")) {
  const appDownloads = document.createElement("div");
  appDownloads.className = "app-downloads";
  appDownloads.innerHTML = `
    <h4>Compatibilitè</h4>
    <a href="https://apps.apple.com/fr/app/smarters-pro/id6450746159" target="_blank" rel="noopener" aria-label="Télécharger Smarters Pro sur l'App Store">
      <img src="https://trimixiptv.com/wp-content/uploads/2025/04/download-apple-store.svg" alt="Smarters Pro App Store">
    </a>
    <a href="https://apps.apple.com/fr/app/smarters-pro/id6450746159" target="_blank" rel="noopener" aria-label="Smarters Pro">
      <img src="https://trimixiptv.com/wp-content/uploads/2025/04/download-google-store.svg" alt="Smarters Pro">
    </a>`;
  const grid = footer.querySelector(".footer-grid");
  (grid || footer).appendChild(appDownloads);
}
