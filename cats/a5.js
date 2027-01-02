function applyState(s){
  if(!s){ s=routeState("home","all",null,null,false); }
  if(s.view==="detail" && s.idx!=null){ openDetail(s.idx, false); return; }
  activeGroup = s.group||"all";
  activeCat = s.cat||null;
  bonsPlans = !!s.bons;
  under1E = false;
  page = 1;
  if(bonsPlans){ sortEl.value="price-asc"; }
  search.value = s.kw || "";
  closeDetail();
  renderCats(); render();
}

function selectGroup(gid){
  closeDetail();
  activeGroup = gid;
  activeCat = null;
  bonsPlans = false;
  under1E = false;
  page = 1;
  renderCats();
  render();
  pushRoute();
  grid.scrollIntoView({behavior:"smooth", block:"start"});
}

function renderVedettes(){
  vedetteTrack.innerHTML = TREE.filter(g => g.id !== "all").map(g => {
    const bg = g.photo ? `style="background-image:url('${g.photo}')"` : "";
    const icon = g.photo ? "" : (VED_ICONS[g.id] || `<span class="cc-emoji">${g.icon}</span>`);
    return `<div class="cat-card" data-group="${g.id}">
      <div class="cc-media" ${bg}>${icon}</div>
      <div class="cc-name">${g.short||g.label}</div>
    </div>`;
  }).join("");
  vedetteTrack.querySelectorAll(".cat-card").forEach(v => {
    v.addEventListener("click", () => selectGroup(v.dataset.group));
  });
}

function renderTheme(){
  const g = groupById("cuisine");
  const items = PRODUCTS.filter(p => g.children.includes(p.cat));
  const min = Math.min(...items.map(p => p.price));
  themeBanner.innerHTML = `
    <div class="theme-left">
      <span class="theme-eyebrow">${g.icon} ${g.label}</span>
      <span class="theme-sub">Ustensiles, verrerie et accessoires de cuisine — ${items.length} articles à prix justes</span>
    </div>
    <div class="theme-right">
      <div class="tr-emoji">${g.icon}</div>
      <div class="tr-badge">Dès €${fmtPrice(min)}</div>
      <div class="tr-size">${items.length} articles</div>
    </div>`;
  themeBanner.onclick = () => selectGroup(g.id);
}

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