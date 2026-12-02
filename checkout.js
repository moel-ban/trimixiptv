const plans = {
  "6-1": {duration: "6 mois", screens: 1, price: "34,99 €", image: "assets/offers-6-1.png"},
  "6-2": {duration: "6 mois", screens: 2, price: "49,99 €", image: "assets/offers-6-2.png"},
  "6-3": {duration: "6 mois", screens: 3, price: "69,99 €", image: "assets/offers-6-3.png"},
  "12-1": {duration: "12 mois", screens: 1, price: "49,99 €", image: "assets/offers-12-1.png"},
  "12-2": {duration: "12 mois", screens: 2, price: "89,99 €", image: "assets/offers-12-2.png"},
  "12-3": {duration: "12 mois", screens: 3, price: "139,99 €", image: "assets/offers-12-3.png"},
  "24-1": {duration: "24 mois", screens: 1, price: "89,99 €", image: "assets/offers-24-1.png"},
  "24-2": {duration: "24 mois", screens: 2, price: "159,99 €", image: "assets/offers-24-2.png"},
  "24-3": {duration: "24 mois", screens: 3, price: "249,99 €", image: "assets/offers-24-3.png"}
};
const selectedPlan = plans[new URLSearchParams(location.search).get("plan")] || plans["6-2"];
document.title = `Commander — Abonnement IPTV ${selectedPlan.duration} | Trimix IPTV`;
document.querySelector(".summary-product img").src = selectedPlan.image;
document.querySelector(".summary-product img").alt = `Abonnement IPTV ${selectedPlan.duration} ${selectedPlan.screens} écran${selectedPlan.screens > 1 ? "s" : ""}`;
document.querySelector(".summary-product h2").innerHTML = `Abonnement IPTV<br>${selectedPlan.duration}`;
document.querySelector(".summary-product p").textContent = `Formule ${selectedPlan.screens} écran${selectedPlan.screens > 1 ? "s" : ""}`;
document.querySelector(".summary-lines > div:first-child b").textContent = selectedPlan.price;
document.querySelector(".summary-lines > div:nth-child(2) span").textContent = `Accès ${selectedPlan.screens} écran${selectedPlan.screens > 1 ? "s" : ""}`;
document.querySelector(".summary-total strong").textContent = selectedPlan.price;
document.querySelector("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Bonjour Trimix IPTV, je souhaite commander l'abonnement ${selectedPlan.duration} pour ${selectedPlan.screens} écran${selectedPlan.screens > 1 ? "s" : ""}. Nom : ${form.get("prenom")} ${form.get("nom")}. E-mail : ${form.get("email")}.`;
  window.open(`https://wa.me/33708261306?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  document.querySelector("#success").classList.add("show");
});
