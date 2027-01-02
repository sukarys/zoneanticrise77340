function renderPromos(){
  const byCat = {};
  PRODUCTS.forEach(p => { (byCat[p.cat] = byCat[p.cat] || []).push(p); });
  let picks = [];
  Object.keys(byCat).forEach(c => { picks = picks.concat(byCat[c].slice(0, 2)); });
  picks = picks.slice(0, 12);
  promosTrack.innerHTML = picks.map(p => {
    const i = PRODUCTS.indexOf(p);
    return `<div class="promo-card" data-idx="${i}">
      <div class="pc-thumb">${p.emoji}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-price">${CURRENCY}${fmtPrice(p.price)}</div>
    </div>`;
  }).join("");
  promosTrack.querySelectorAll(".promo-card").forEach(c => {
    c.addEventListener("click", () => openDetail(+c.dataset.idx));
  });
}

function renderUnder1(){
  const picks = PRODUCTS.filter(p => p.price < 1).slice(0, 12);
  under1Track.innerHTML = picks.map(p => {
    const i = PRODUCTS.indexOf(p);
    return `<div class="promo-card" data-idx="${i}">
      <div class="pc-thumb">${p.emoji}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-price">${CURRENCY}${fmtPrice(p.price)}</div>
    </div>`;
  }).join("");
  under1Track.querySelectorAll(".promo-card").forEach(c => {
    c.addEventListener("click", () => openDetail(+c.dataset.idx));
  });
}