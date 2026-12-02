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
  whatsapp.innerHTML = `<svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.2a12.7 12.7 0 0 0-10.9 19l-1.3 4.8 4.9-1.3A12.8 12.8 0 1 0 16 3.2Zm0 23.2a10.4 10.4 0 0 1-5.3-1.5l-.4-.2-2.9.8.8-2.8-.3-.5a10.3 10.3 0 1 1 8.1 4.2Zm5.7-7.7c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.5-.7-2.5-1.2-3.5-2.7-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.6s1.2 3 1.4 3.2c.2.2 2.3 3.5 5.6 4.9 2.1.9 2.4.7 2.9.7.4 0 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3Z"/></svg><span>WhatsApp</span>`;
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
