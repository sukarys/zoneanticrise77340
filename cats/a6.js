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

function fmtPrice(n){ return n.toFixed(2); }

function getFavs(){
  try { return JSON.parse(localStorage.getItem("za_favoris")) || []; } catch(e) { return []; }
}
function isFav(ref){ return getFavs().includes(ref); }
function toggleFav(ref){
  const f = getFavs();
  const i = f.indexOf(ref);
  if(i >= 0){ f.splice(i, 1); } else { f.push(ref); }
  localStorage.setItem("za_favoris", JSON.stringify(f));
  return i < 0;
}

function renderSideCats(){
  sideCats.innerHTML = TREE.filter(g => FEATURED_IDS.includes(g.id)).map(g => {
    const bg = g.photo ? `style="background-image:url('${g.photo}')"` : "";
    const emoji = g.photo ? "" : `<span class="scc-emoji">${g.icon}</span>`;
    return `<div class="side-cat-card" data-group="${g.id}">
      <div class="scc-media" ${bg}>${emoji}</div>
      <div class="scc-name">${g.label}</div>
    </div>`;
  }).join("");
  sideCats.querySelectorAll(".side-cat-card").forEach(el => {
    el.addEventListener("click", () => selectGroup(el.dataset.group));
  });
}

function renderSidePromo(){
  const p = PROMOS[0];
  sidePromo.dataset.group = p.group;
  sidePromo.innerHTML = `<div class="sp-badge">${CURRENCY}${fmtPrice(p.price)}</div><div class="sp-emoji">${p.emoji}</div><div class="sp-title">${p.name}</div>`;
}
sidePromo.addEventListener("click", () => selectGroup(sidePromo.dataset.group));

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