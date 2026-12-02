const blogCards = [...document.querySelectorAll(".blog-card")];
const blogSearch = document.querySelector("#blogSearch");
const categoryButtons = [...document.querySelectorAll("[data-category]")];

function filterArticles() {
  const query = (blogSearch?.value || "").trim().toLowerCase();
  const active = document.querySelector("[data-category].active")?.dataset.category || "all";
  blogCards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    const category = card.dataset.category || "guide";
    card.hidden = (query && !text.includes(query)) || (active !== "all" && category !== active);
  });
}
blogSearch?.addEventListener("input", filterArticles);
categoryButtons.forEach((button) => button.addEventListener("click", () => {
  categoryButtons.forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  filterArticles();
}));
blogCards.forEach((card) => {
  if (!card.querySelector(".card-author")) {
    card.insertAdjacentHTML("beforeend", `<div class="card-author"><span class="mini-avatar">T</span><span>Équipe éditoriale Trimix</span></div>`);
  }
});

const article = document.querySelector(".article[data-article]");
if (article) {
  const meta = document.querySelector(".article-meta");
  if (meta && !meta.textContent.includes("Publié par")) {
    meta.textContent = `Publié par Équipe éditoriale Trimix · ${meta.textContent}`;
  }
  const toc = document.querySelector("#articleToc");
  const headings = [...article.querySelectorAll("h2, h3")];
  headings.forEach((heading, index) => {
    if (!heading.id) heading.id = `section-${index + 1}`;
  });
  if (toc && headings.length) {
    toc.innerHTML = `<strong>Dans ce guide</strong><ol>${headings.map((heading) => `<li><a href="#${heading.id}">${heading.textContent}</a></li>`).join("")}</ol>`;
  }
  const articleOrder = ["meilleur-iptv-2027.html", "iptv-multi-ecrans-1-2-3.html", "guide-achat-iptv.html", "guide-installation.html", "guide-multi-ecrans.html", "guide-lecteur.html"];
  const current = location.pathname.split("/").pop();
  const position = articleOrder.indexOf(current);
  const previous = position > 0 ? articleOrder[position - 1] : null;
  const next = position >= 0 && position < articleOrder.length - 1 ? articleOrder[position + 1] : null;
  article.insertAdjacentHTML("beforeend", `<div class="author-card"><span class="avatar">T</span><div><strong>Équipe éditoriale Trimix</strong><span>Guide vérifié et mis à jour pour les utilisateurs francophones.</span></div></div><nav class="article-nav" aria-label="Navigation entre les guides">${previous ? `<a href="${previous}">← Guide précédent</a>` : "<span></span>"}${next ? `<a href="${next}">Guide suivant →</a>` : "<span></span>"}</nav>`);
  const share = document.querySelector("#shareArticle");
  share?.addEventListener("click", async () => {
    const data = { title: document.title, text: document.querySelector("h1")?.textContent || document.title, url: location.href };
    if (navigator.share) await navigator.share(data);
    else await navigator.clipboard?.writeText(location.href);
    share.textContent = "Lien copié ✓";
  });
}
