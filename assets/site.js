"use strict";
const filterbar = document.querySelector("[data-filterbar]");
if (filterbar) {
  const cards = [...document.querySelectorAll(".vehicle")];
  const filters = [...filterbar.querySelectorAll("[data-filter]")];
  const search = document.getElementById("arama");
  const result = document.getElementById("sonuc");
  const empty = document.getElementById("bos");
  let category = "Tümü";
  const normalize = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
  function update() {
    const q = normalize(search.value.trim());
    let count = 0;
    for (const card of cards) {
      const match = (category === "Tümü" || card.dataset.category === category) && normalize(card.dataset.search).includes(q);
      card.hidden = !match;
      if (match) count++;
    }
    result.textContent = count + " keşif noktası";
    empty.hidden = count !== 0;
  }
  filters.forEach(btn => btn.addEventListener("click", () => {
    category = btn.dataset.filter;
    filters.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    update();
  }));
  search.addEventListener("input", update);
  filterbar.hidden = false; result.hidden = false; update();
}
for (const button of document.querySelectorAll("[data-copy]")) {
  if (!navigator.clipboard || !window.isSecureContext) continue;
  button.hidden = false;
  button.addEventListener("click", async () => {
    const status = button.parentElement.querySelector(".copy-status");
    try { await navigator.clipboard.writeText(button.dataset.copy); status.textContent = "Adres kopyalandı."; }
    catch { status.textContent = "Adres kopyalanamadı. Yukarıdaki adresi seçip kopyalayabilirsin."; }
  });
}
