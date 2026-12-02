const plans = {
  "6-2": {duration: "6 mois", price: "49,99 €", image: "https://trimixiptv.com/wp-content/uploads/2026/09/Trimix-IPTV-6-mois-2-ecrans-700x700.png"},
  "12-2": {duration: "12 mois", price: "89,99 €", image: "https://trimixiptv.com/wp-content/uploads/2026/09/Trimix-IPTV-12-mois-2-ecrans-700x700.png"},
  "24-2": {duration: "24 mois", price: "159,99 €", image: "https://trimixiptv.com/wp-content/uploads/2026/09/Trimix-IPTV-24-mois-2-ecrans-700x700.png"}
};
const selectedPlan = plans[new URLSearchParams(location.search).get("plan")] || plans["6-2"];
document.title = `Commander — Abonnement IPTV ${selectedPlan.duration} | Trimix IPTV`;
document.querySelector(".summary-product img").src = selectedPlan.image;
document.querySelector(".summary-product h2").innerHTML = `Abonnement IPTV<br>${selectedPlan.duration}`;
document.querySelector(".summary-lines > div:first-child b").textContent = selectedPlan.price;
document.querySelector(".summary-total strong").textContent = selectedPlan.price;
document.querySelector("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Bonjour Trimix IPTV, je souhaite commander l'abonnement ${selectedPlan.duration} pour 2 écrans. Nom : ${form.get("prenom")} ${form.get("nom")}. E-mail : ${form.get("email")}.`;
  window.open(`https://wa.me/33708261306?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  document.querySelector("#success").classList.add("show");
});
