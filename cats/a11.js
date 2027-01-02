function renderRecos(){
  const byCat = {};
  PRODUCTS.forEach(p => { (byCat[p.cat] = byCat[p.cat] || []).push(p); });
  let picks = [];
  Object.keys(byCat).forEach(c => { picks = picks.concat(byCat[c].slice(0, 2)); });
  picks = picks.slice(0, 12);
  recoTrack.innerHTML = picks.map(p => {
    const i = PRODUCTS.indexOf(p);
    return `<div class="promo-card" data-idx="${i}">
      <div class="pc-thumb">${p.emoji}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-price">${CURRENCY}${fmtPrice(p.price)}</div>
    </div>`;
  }).join("");
  recoTrack.querySelectorAll(".promo-card").forEach(c => {
    c.addEventListener("click", () => openDetail(+c.dataset.idx));
  });
}