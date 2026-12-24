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

// Accessible zoom. The image link also works without JavaScript.
if (typeof HTMLDialogElement !== "undefined" && document.querySelector("[data-exploded]")) {
  const dlg = document.createElement("dialog");
  dlg.className = "exploded-dialog";
  const title = document.querySelector(".detail-hero h1")?.textContent || "Parçalarını Keşfet";
  dlg.setAttribute("aria-label", title + " – büyütülmüş görünüm");
  dlg.innerHTML = '<div class="dialog-bar"><strong></strong><button class="close-image" type="button">Kapat ×</button></div><img alt=""><a class="open-original" target="_blank" rel="noopener">Görseli tam boyutta aç</a>';
  dlg.querySelector("strong").textContent = title + " · Parçalarını Keşfet";
  dlg.querySelector("button").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (event) => { if (event.target === dlg) dlg.close(); });
  document.body.appendChild(dlg);
  for (const link of document.querySelectorAll("[data-exploded]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      dlg.querySelector("img").src = link.href;
      dlg.querySelector("img").alt = document.querySelector(".exploded-link img")?.alt || title + " parçalarına ayrılmış görünüm";
      dlg.querySelector(".open-original").href = link.href;
      dlg.showModal();
    });
  }
}
