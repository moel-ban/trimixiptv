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

const cmsKey = "trimixEditorialArticles";
const seedArticles = [
  {id:"achat",title:"Comment choisir un abonnement IPTV ?",slug:"choisir-abonnement-iptv",category:"Guide",status:"published",date:"2026-06-12",seoTitle:"Comment choisir un abonnement IPTV ? | Trimix IPTV",meta:"Les critères essentiels pour comparer une formule IPTV : durée, prix, écrans et compatibilité.",image:"https://trimixiptv.com/wp-content/uploads/2026/09/Trimix-IPTV-offres-6-12-et-24-mois-768x512.png",content:"Comparez le prix total, la durée et les lectures simultanées avant de choisir.",links:"offres.html, guide-multi-ecrans.html, compatibilite.html"},
  {id:"installation",title:"Installer un lecteur IPTV sur son appareil",slug:"installer-lecteur-iptv",category:"Installation",status:"published",date:"2026-06-08",seoTitle:"Guide installation IPTV sur Smart TV et Android TV",meta:"Les étapes générales pour préparer une installation IPTV sur Smart TV, box, mobile ou ordinateur.",image:"https://trimixiptv.com/wp-content/uploads/2025/04/Trimix-IPTV-6-mois-1-ecran-700x700.png",content:"Identifiez votre système, choisissez une application officielle et préparez vos informations d'accès.",links:"compatibilite.html, guide-lecteur.html, faq.html"},
  {id:"multi",title:"IPTV multi-écrans : choisir 1, 2 ou 3 écrans",slug:"iptv-multi-ecrans",category:"Foyer",status:"published",date:"2026-06-02",seoTitle:"IPTV multi-écrans : choisir 1, 2 ou 3 écrans",meta:"Calculez le nombre de lectures simultanées nécessaires pour votre foyer.",image:"https://trimixiptv.com/wp-content/uploads/2026/09/Trimix-IPTV-12-mois-3-ecrans-700x700.png",content:"Le nombre d'écrans correspond aux lectures simultanées, pas au nombre d'appareils installés.",links:"offres.html, guide-achat-iptv.html, faq.html"},
  {id:"player",title:"Lecteur IPTV, application et abonnement",slug:"lecteur-iptv-application-abonnement",category:"Technique",status:"published",date:"2026-05-27",seoTitle:"Lecteur IPTV : application, licence et abonnement",meta:"Comprenez la différence entre un lecteur, sa licence et l'accès à un service.",image:"https://trimixiptv.com/wp-content/uploads/2026/09/Trimix-IPTV-24-mois-2-ecrans-700x700.png",content:"Un lecteur affiche les informations de connexion ; il ne constitue pas automatiquement un abonnement.",links:"guide-installation.html, compatibilite.html, offres.html"}
];
let editorialArticles = JSON.parse(localStorage.getItem(cmsKey) || "null") || seedArticles;
const $ = (id) => document.getElementById(id);
const articleForm = $("articleForm");
const articleList = $("articleList");
function safe(value) { return String(value || "").replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char])); }
function renderArticles() {
  if (!articleList) return;
  const filter = $("contentFilter")?.value || "all";
  const rows = editorialArticles.filter((item) => filter === "all" || item.status === filter);
  $("articleCount").textContent = `${editorialArticles.length} article${editorialArticles.length > 1 ? "s" : ""} enregistré${editorialArticles.length > 1 ? "s" : ""}`;
  articleList.innerHTML = rows.map((item) => `<button class="cms-item" data-id="${safe(item.id)}"><span class="cms-thumb">${item.image ? `<img src="${safe(item.image)}" alt="">` : "✎"}</span><span><strong>${safe(item.title)}</strong><small>${safe(item.category)} · ${safe(item.status)} · ${safe(item.date)}</small></span><b>›</b></button>`).join("") || "<p class=\"cms-empty\">Aucun article pour ce filtre.</p>";
  articleList.querySelectorAll("[data-id]").forEach((button) => button.addEventListener("click", () => loadArticle(button.dataset.id)));
}
function clearEditor() {
  articleForm?.reset();
  $("articleId").value = "";
  $("editorTitle").textContent = "Nouvel article";
  $("deleteArticle").disabled = true;
}
function loadArticle(id) {
  const item = editorialArticles.find((entry) => entry.id === id);
  if (!item) return;
  $("articleId").value = item.id; $("articleTitle").value = item.title; $("articleSlug").value = item.slug; $("articleCategory").value = item.category; $("articleStatus").value = item.status; $("articleDate").value = item.date || ""; $("articleImageUrl").value = item.image || ""; $("articleSeoTitle").value = item.seoTitle || ""; $("articleMeta").value = item.meta || ""; $("articleContent").value = item.content || ""; $("articleLinks").value = item.links || "";
  $("editorTitle").textContent = "Modifier l'article"; $("deleteArticle").disabled = false;
}
function persistArticles() { localStorage.setItem(cmsKey, JSON.stringify(editorialArticles)); renderArticles(); }
articleForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = $("articleId").value || `article-${Date.now()}`;
  const current = editorialArticles.find((item) => item.id === id);
  const item = {id,title:$("articleTitle").value.trim(),slug:$("articleSlug").value.trim(),category:$("articleCategory").value,status:$("articleStatus").value,date:$("articleDate").value || new Date().toISOString().slice(0,10),image:$("articleImageUrl").value.trim(),seoTitle:$("articleSeoTitle").value.trim(),meta:$("articleMeta").value.trim(),content:$("articleContent").value.trim(),links:$("articleLinks").value.trim()};
  if (current) Object.assign(current, item); else editorialArticles.unshift(item);
  const file = $("articleImage").files?.[0];
  if (file) { const reader = new FileReader(); reader.onload = () => { item.image = reader.result; persistArticles(); }; reader.readAsDataURL(file); } else persistArticles();
  $("articleId").value = id; $("deleteArticle").disabled = false; $("editorTitle").textContent = "Modifier l'article"; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2200);
});
$("newArticle")?.addEventListener("click", clearEditor);
$("contentFilter")?.addEventListener("change", renderArticles);
$("deleteArticle")?.addEventListener("click", () => { const id = $("articleId").value; if (!id) return; editorialArticles = editorialArticles.filter((item) => item.id !== id); persistArticles(); clearEditor(); });
renderArticles(); clearEditor();
