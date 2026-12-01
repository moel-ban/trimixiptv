if (sessionStorage.getItem("trimixAdminAuthenticated") !== "true") {
  window.location.replace("admin-login.html");
}
const navItems = document.querySelectorAll("[data-view]");
const views = document.querySelectorAll(".view");
const sidebar = document.querySelector("#sidebar");
const toast = document.querySelector("#toast");
function showView(id) {
  views.forEach((view) => view.classList.toggle("active-view", view.id === id));
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === id));
  history.replaceState(null, "", `#${id}`);
  sidebar.classList.remove("open");
}
navItems.forEach((item) => item.addEventListener("click", (event) => { event.preventDefault(); showView(item.dataset.view); }));
document.querySelector("#sidebarToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
const orderData = [
  ["Sophie Adam","sophie.adam@email.fr","12 mois · 2 écrans","89,99 €","Il y a 12 min","success","Payée","pink","SA"],
  ["Lucas Martin","lucas.martin@email.fr","6 mois · 1 écran","34,99 €","Il y a 38 min","success","Payée","blue","LM"],
  ["Camille Laurent","camille.l@email.fr","24 mois · 3 écrans","249,99 €","Il y a 1 h","pending","En attente","yellow","CL"],
  ["Nicolas Bernard","nicolas.b@email.fr","12 mois · 1 écran","49,99 €","Il y a 2 h","success","Payée","green","NB"]
];
document.querySelector("#ordersBody").innerHTML = orderData.map((row) => `<tr><td><span class="table-avatar ${row[7]}">${row[8]}</span><div class="person">${row[0]}<small>${row[1]}</small></div></td><td>${row[2]}</td><td><b>${row[3]}</b></td><td>${row[4]}</td><td><span class="status ${row[5]}">${row[6]}</span></td><td><button class="row-more">•••</button></td></tr>`).join("");
document.querySelector("#globalSearch").addEventListener("input", (event) => {
  const value = event.target.value.toLowerCase();
  document.querySelectorAll("#ordersBody tr").forEach((row) => row.style.display = row.textContent.toLowerCase().includes(value) ? "" : "none");
});
document.querySelector("#exportBtn").addEventListener("click", () => {
  const csv = "Client,Formule,Montant,Statut\n" + orderData.map((row) => `${row[0]},${row[2]},${row[3]},${row[6]}`).join("\n");
  const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"})); link.download = "rapport-trimix.csv"; link.click();
});
document.querySelector("#saveSettings")?.addEventListener("click", () => { toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2200); });
document.querySelector("#logout")?.addEventListener("click", () => { sessionStorage.removeItem("trimixAdminAuthenticated"); window.location.replace("admin-login.html"); });
const initialView = location.hash.slice(1); if (document.getElementById(initialView)) showView(initialView);
