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
