
const CURRENCY = "€";
const ALYA_DESC = {
  title: "ALYA — Diffuseur à bâtonnets · Reed Diffuser 100 ml",
  intro: "Diffuseur de parfum d'intérieur au flacon en verre élégant, livré avec des bâtonnets en rattan. Il parfume votre salon, chambre, bureau ou salle de bain en continu, sans électricité ni flamme : le parfum se diffuse naturellement par les bâtonnets, pour une ambiance durable et discrète.",
  points: [
    "Contenance 100 ml (3,3 fl.oz) — 4 bâtonnets inclus",
    "Diffusion durable jusqu'à 8 semaines selon l'utilisation",
    "Sans énergie : pas de pile, pas de feu, fonctionnement 100 % naturel",
    "Intensité réglable : plus de bâtonnets = odeur plus marquée, moins = plus discret",
    "Flacon verre + packaging soigné, idéal en déco et en cadeau",
    "Multiples senteurs disponibles : Lavande, Café Latte, Vanille, Rose, Océan/Marine, Baies mélangées, Muguet, Mixed Berries, Pineapple & Coconut, Exotic Leaves, Spa, Cool Linen, Caramel Cookie…"
  ],
  tipsTitle: "Conseils d'utilisation",
  tips: [
    "Ouvrir le flacon et insérer les bâtonnets.",
    "Retourner les bâtonnets toutes les 1 à 2 semaines pour relancer la diffusion.",
    "Placer le diffuseur à l'abri de la chaleur et de la lumière directe.",
    "Tenir hors de portée des enfants et des animaux."
  ]
};
const ALYA_IMG = {"8696601070270": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/M2pBblopfoNLFxx5UGacvTvjngh", "8696601070379": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/F1dmbszG1oAz5QxGSIwcoScCnSh", "8696601070232": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/PTQHb9R6uoipqKxcWLMcSXabnMg", "8696601070300": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/VPNEbpf9goaZldx1mBDcfGgunFb", "8696601070195": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Bqkjb4FWLop2BHxr96Wcdv7zn9d", "8696601070218": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/N8yibOgW1ogx7lx5g6xc2puYnMh", "8696601070348": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/JQWYbORRpoam12xn54ZclYacnLd", "8696601070119": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Z504btR5koGGvJxeubCcNzkcnUL", "8696601070393": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TWXibILnxo1LZxxDQO4cH1nMnNS", "8696601070317": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/UDlXbO1nHoPo69xRd1BcyBmynLh", "8696601070355": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/VJJfbVVzgo2UglxGEYHcA0tJnNh", "8696601107556": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/IZ0SbVb6NoQ6xfxjZzhcRCRMnMe", "8696601107518": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/T6ikbHdLoorRN9xIPpUcZynSniL", "8696601107563": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Mwg8b9mUNoeRJ8xegUTcexStnFe", "8696601107532": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GTHNbHodZoBiQcxp3TIcz2Vrnxf", "8696601107587": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/W3q9brw1zoFI4exzEqdc7v1yn6b", "8696601107549": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OMB5bsPLYoFWgVxnAW8cXifYnsg", "8696601107525": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/LUefbwLScozH42xrE1gcwkl1nwc", "8696601107594": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/KJ4ibTb0aoaIeSxG0M0cIXahnHh", "8696601107570": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Q7wobwESZoFrG3x2hV8cEcMTno0", "8696601107501": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/L0gLbp4mLo92YzxEx5ScUovbnOg", "8696601070171": "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/USvMbeXxjoS5h2xPq58cHcNCnOh"};
const CAT_MAP = [
  ["Matériel de cuisine", [... CAT_1a, ... CAT_1b, ... CAT_1c, ... CAT_1d, ... CAT_1e, ... CAT_1f, ... CAT_1g, ... CAT_1h, ... CAT_1i, ... CAT_1j, ... CAT_1k, ... CAT_1l]],
  ["Alimentation & snacks", [... CAT_2a, ... CAT_2b, ... CAT_2c]],
  ["Produits de ménage", [... CAT_3a, ... CAT_3b, ... CAT_3c, ... CAT_3d, ... CAT_3e, ... CAT_3f, ... CAT_3g]],
  ["Hygiène & beauté", [... CAT_4a, ... CAT_4b, ... CAT_4c, ... CAT_4d, ... CAT_4e]],
  ["Parfumerie", [... CAT_5a, ... CAT_5b, ... CAT_5c]],
  ["Textile & hiver", CAT_6a],
  ["Linge de maison", [... CAT_7a, ... CAT_7b, ... CAT_7c, ... CAT_7d, ... CAT_7e]],
  ["Maison & loisirs", [... CAT_8a, ... CAT_8b, ... CAT_8c, ... CAT_8d, ... CAT_8e, ... CAT_8f, ... CAT_8g, ... CAT_8h]],
  ["Jouets & peluches", [... CAT_9a, ... CAT_9b, ... CAT_9c, ... CAT_9d, ... CAT_9e, ... CAT_9f, ... CAT_9g, ... CAT_9h, ... CAT_9i, ... CAT_9j, ... CAT_9k, ... CAT_9l]]
];
const PRODUCTS = CAT_MAP.flatMap(([cat, arr]) =>
  arr.map(p => ({ cat, emoji: p.emoji, name: p.name, ref: p.ref, price: p.price }))
);

const grid   = document.getElementById("grid");
const paginationEl = document.getElementById("pagination");
const catsEl = document.getElementById("cats");
const search = document.getElementById("search");
const countEl= document.getElementById("count");
const sortEl = document.getElementById("sortSelect");
const sortDD = document.getElementById("sortDD");
const sortDDBtn = document.getElementById("sortDDBtn");
const sortDDLabel = document.getElementById("sortDDLabel");
const sortDDMenu = document.getElementById("sortDDMenu");
const SORT_LABELS = { "pertinence":"Pertinence", "name-asc":"Nom, A à Z", "name-desc":"Nom, Z à A", "price-asc":"Prix, croissant", "price-desc":"Prix, décroissant" };
function syncSortLabel(){
  sortDDLabel.textContent = SORT_LABELS[sortEl.value] || sortEl.value;
  sortDDMenu.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.val === sortEl.value));
}
const emptyEl= document.getElementById("empty");
const catalogView= document.getElementById("catalogView");
const crumbEl= document.getElementById("crumb");
const listViewEl= document.getElementById("listView");
const detailViewEl= document.getElementById("detailView");
const mainCrumbEl= document.getElementById("mainCrumb");
const vedetteTrack= document.getElementById("vedetteTrack");
const themeBanner= document.getElementById("themeBanner");
const promosTrack= document.getElementById("promosTrack");
const under1Track= document.getElementById("under1Track");
const homeHero= document.getElementById("homeHero");
const resultLayout= document.getElementById("resultLayout");
const sidePromo= document.getElementById("sidePromo");
const sideCats= document.getElementById("sideCats");
const recoTrack= document.getElementById("recoTrack");

const CAT_EMOJI = {};
PRODUCTS.forEach(p => { CAT_EMOJI[p.cat] = p.emoji; });

const TREE = [
  {id:"all", label:"Tous", short:"Tous", icon:"🏠", photo:"", badge:"", children:[]},
  {id:"cuisine", label:"Cuisine & art de la table", short:"Cuisine", icon:"🍳", photo:"", badge:"", children:["Matériel de cuisine"]},
  {id:"maison", label:"Maison & déco", short:"Maison & déco", icon:"🛏️", photo:"", badge:"", children:["Linge de maison","Textile & hiver","Maison & loisirs"]},
  {id:"alimentation", label:"Alimentation & snacks", short:"Alimentation", icon:"🍿", photo:"", badge:"", children:["Alimentation & snacks"]},
  {id:"hygiene", label:"Hygiène & beauté", short:"Hygiène & beauté", icon:"🧴", photo:"", badge:"", children:["Hygiène & beauté","Parfumerie"]},
  {id:"jouets", label:"Jouets & loisirs", short:"Jouets", icon:"🧸", photo:"", badge:"", children:["Jouets & peluches"]},
  {id:"menage", label:"Entretien & ménage", short:"Ménage", icon:"🧹", photo:"", badge:"", children:["Produits de ménage"]}
];
const FEATURED_IDS = ["cuisine","maison","alimentation"];
const VED_ICONS = {
  cuisine: "<svg class='cc-icon' viewBox='0 0 24 24'><circle cx='10' cy='12' r='6'/><path d='M16 12h5M3 12h2'/></svg>",
  maison: "<svg class='cc-icon' viewBox='0 0 24 24'><path d='M3 11l9-8 9 8'/><path d='M5 10v10h14V10'/><path d='M10 20v-6h4v6'/></svg>",
  alimentation: "<svg class='cc-icon' viewBox='0 0 24 24'><path d='M9 3h6v3l1.5 3v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V9L9 6z'/><path d='M9 12h6'/></svg>"
};
const PAGE_SIZE = 30;
let activeGroup = "all";
let activeCat = null;
let detailIdx = null;
let bonsPlans = false;
let under1E = false;
let page = 1;

function groupById(id){ return TREE.find(g => g.id === id); }

function routeState(view, group, cat, idx, bons){
  return {view:view, group:group, cat:cat||null, idx:idx, bons:!!bons};
}
function hashFromState(s){
  if(s.view==="detail") return "/p/"+s.idx;
  if(s.view==="home") return "/";
  if(s.bons) return "/bons-plans";
  return "/g/"+s.group+(s.cat?"/"+encodeURIComponent(s.cat):"");
}
function pushRoute(){
  const s = routeState(
    detailViewEl.style.display==="block" ? "detail" : (homeHero.style.display==="block" ? "home" : "list"),
    activeGroup, activeCat, detailIdx, bonsPlans
  );
  history.pushState(s, "", "#" + hashFromState(s));
}
function applyState(s){
  if(!s){ s=routeState("home","all",null,null,false); }
  if(s.view==="detail" && s.idx!=null){ openDetail(s.idx, false); return; }
  activeGroup = s.group||"all";
  activeCat = s.cat||null;
  bonsPlans = !!s.bons;
  under1E = false;
  page = 1;
  if(bonsPlans){ sortEl.value="price-asc"; }
  if(activeGroup==="all"){ search.value=""; }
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

function pageNumbers(cur, total){
  if(total <= 7) return Array.from({length: total}, (_, i) => i+1);
  const keep = new Set([1, 2, cur-1, cur, cur+1, total-1, total].filter(n => n>=1 && n<=total));
  const arr = [...keep].sort((a,b)=>a-b);
  const out = [];
  arr.forEach((n, i) => {
    if(i>0 && n - arr[i-1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

function goPage(p){
  page = Math.max(1, p);
  render();
  grid.scrollIntoView({behavior:"smooth", block:"start"});
}

function render(){
  const kw = search.value.trim().toLowerCase();
  const grp = groupById(activeGroup);
  const list = PRODUCTS.map((p,i) => ({p, i})).filter(o => {
    const okGrp = activeGroup === "all" || grp.children.includes(o.p.cat);
    const okCat = !activeCat || o.p.cat === activeCat;
    const okKw  = !kw || o.p.name.toLowerCase().includes(kw) || o.p.ref.includes(kw);
    const okU1  = !under1E || o.p.price < 1;
    return okGrp && okCat && okKw && okU1;
  });

  const sort = sortEl.value;
  const sorted = list.slice().sort((a,b) => {
    if (sort==="name-asc")  return a.p.name.localeCompare(b.p.name, "fr");
    if (sort==="name-desc") return b.p.name.localeCompare(a.p.name, "fr");
    if (sort==="price-asc")  return a.p.price - b.p.price;
    if (sort==="price-desc") return b.p.price - a.p.price;
    return 0;
  });

  countEl.textContent = `${list.length} produit${list.length > 1 ? "s" : ""}`;
  emptyEl.style.display = list.length ? "none" : "block";
  syncSortLabel();
  const isHome = activeGroup === "all" && !activeCat && !kw && !bonsPlans && !under1E;
  homeHero.style.display = isHome ? "block" : "none";
  resultLayout.style.display = isHome ? "none" : "grid";
  catalogView.style.display = "block";
  crumbEl.textContent = under1E ? "Moins de 1 €" : (bonsPlans ? "Nos bons plans" : (activeGroup === "all" ? "Tous les produits" : (activeCat || grp.label)));

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  if(page > totalPages) page = totalPages;
  const pageItems = sorted.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  grid.innerHTML = pageItems.map(o => `
    <div class="card" data-idx="${o.i}">
      <div class="thumb">${ALYA_IMG[o.p.ref] ? `<img src="${ALYA_IMG[o.p.ref]}" alt="${o.p.name}">` : o.p.emoji}</div>
      <div class="body">
        <div class="name">${o.p.name}</div>
        <div class="ref">Ref. ${o.p.ref}</div>
        <div class="price-row">
          <span class="price"><span class="cur">${CURRENCY}</span>${fmtPrice(o.p.price)}</span>
        </div>
      </div>
    </div>
  `).join("");

  if(sorted.length <= PAGE_SIZE){
    paginationEl.style.display = "none";
  } else {
    paginationEl.style.display = "flex";
    const nums = pageNumbers(page, totalPages);
    paginationEl.innerHTML =
      `<button data-pg="${page-1}" ${page<=1?"disabled":""} aria-label="Précédent">‹</button>` +
      nums.map(n => n==="…" ? `<span class="pg-ellipsis">…</span>` : `<button data-pg="${n}" class="${n===page?"active":""}">${n}</button>`).join("") +
      `<button data-pg="${page+1}" ${page>=totalPages?"disabled":""} aria-label="Suivant">›</button>`;
    paginationEl.querySelectorAll("button[data-pg]").forEach(b => {
      b.addEventListener("click", () => goPage(+b.dataset.pg));
    });
  }
}

function renderCats(){
  catsEl.innerHTML = TREE.map(g => {
    const isActive = activeGroup === g.id;
    const menu = g.children.length ? `
      <div class="cat-menu">
        <div class="menu-head">${g.icon} ${g.label}</div>
        <button class="menu-all ${!activeCat && isActive ? "active" : ""}" data-group="${g.id}" data-cat="">Tous</button>
        ${g.children.map(c => `<button data-group="${g.id}" data-cat="${c}" class="${activeCat===c?"active":""}"><span>${CAT_EMOJI[c]||"•"}</span>${c}</button>`).join("")}
      </div>` : "";
    return `<div class="cat-group ${isActive?"active":""}" data-group="${g.id}">
      <button class="group-btn" data-group="${g.id}">${g.icon} ${g.short||g.label}</button>
      ${menu}
    </div>`;
  }).join("");

  catsEl.querySelectorAll(".group-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const gid = btn.dataset.group;
      closeDetail();
      activeGroup = gid;
      activeCat = null;
      bonsPlans = false;
      under1E = false;
      page = 1;
      btn.closest(".cat-group").classList.toggle("open");
      renderCats();
      render();
      pushRoute();
    });
  });
  catsEl.querySelectorAll(".cat-menu button").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      closeDetail();
      activeGroup = btn.dataset.group;
      activeCat = btn.dataset.cat || null;
      bonsPlans = false;
      under1E = false;
      page = 1;
      renderCats();
      render();
      pushRoute();
    });
  });
}

function closeDetail(){
  detailViewEl.style.display = "none";
  listViewEl.style.display = "block";
  detailViewEl.innerHTML = "";
  mainCrumbEl.style.display = "block";
}

function goHome(){
  closeDetail();
  activeGroup = "all";
  activeCat = null;
  search.value = "";
  bonsPlans = false;
  under1E = false;
  sortEl.value = "pertinence";
  page = 1;
  renderCats();
  render();
  pushRoute();
}

function goBonsPlans(){
  closeDetail();
  activeGroup = "all";
  activeCat = null;
  search.value = "";
  bonsPlans = true;
  under1E = false;
  sortEl.value = "price-asc";
  page = 1;
  renderCats();
  render();
  pushRoute();
  grid.scrollIntoView({behavior:"smooth", block:"start"});
}

function goUnder1E(){
  closeDetail();
  activeGroup = "all";
  activeCat = null;
  search.value = "";
  bonsPlans = false;
  under1E = true;
  sortEl.value = "price-asc";
  page = 1;
  renderCats();
  render();
  pushRoute();
  grid.scrollIntoView({behavior:"smooth", block:"start"});
}

function goCat(cat){
  const g = TREE.find(x => x.children.includes(cat));
  closeDetail();
  bonsPlans = false;
  under1E = false;
  page = 1;
  if (g) { activeGroup = g.id; activeCat = cat; } else { activeGroup = "all"; activeCat = null; }
  renderCats();
  render();
  pushRoute();
}

const AFFINITY = {
  "Alimentation & snacks": ["Matériel de cuisine", "Maison & loisirs", "Jouets & peluches"],
  "Matériel de cuisine": ["Alimentation & snacks", "Maison & loisirs", "Linge de maison"],
  "Hygiène & beauté": ["Parfumerie", "Produits de ménage"],
  "Parfumerie": ["Hygiène & beauté", "Maison & loisirs"],
  "Produits de ménage": ["Linge de maison", "Hygiène & beauté"],
  "Linge de maison": ["Textile & hiver", "Maison & loisirs", "Produits de ménage"],
  "Textile & hiver": ["Linge de maison", "Hygiène & beauté"],
  "Maison & loisirs": ["Matériel de cuisine", "Linge de maison", "Jouets & peluches"],
  "Jouets & peluches": ["Alimentation & snacks", "Maison & loisirs"]
};
function buildRelated(i, cat){
  const out = [];
  const used = new Set([i]);
  const pushFrom = (c, n) => {
    let added = 0;
    PRODUCTS.forEach((x, idx) => {
      if (added >= n || used.has(idx) || x.cat !== c) return;
      used.add(idx); out.push({x, idx}); added++;
    });
  };
  pushFrom(cat, 6);
  (AFFINITY[cat] || []).forEach(ac => pushFrom(ac, 3));
  if (out.length < 12) {
    PRODUCTS.forEach((x, idx) => {
      if (out.length >= 12) return;
      if (!used.has(idx)) { used.add(idx); out.push({x, idx}); }
    });
  }
  return out.slice(0, 12);
}

function openDetail(i, record){
  detailIdx = i;
  const p = PRODUCTS[i];
  const related = buildRelated(i, p.cat);
  const recoCats = [p.cat, ...(AFFINITY[p.cat] || [])].filter((c, i, arr) => arr.indexOf(c) === i && PRODUCTS.some(x => x.cat === c));
  const fav = isFav(p.ref);

  detailViewEl.innerHTML = `
    <div class="breadcrumb">
      <div class="wrap"><span class="crumb-link" data-action="home">🏠 Accueil</span><span class="sep">/</span><span class="crumb-link" data-action="cat" data-cat="${p.cat}">${p.cat}</span><span class="sep">/</span><span class="crumb">${p.name}</span></div>
    </div>
    <div class="detail">
      <div class="detail-back"><button id="detailBack" type="button">← Retour</button></div>
      <div class="detail-grid">
        <div class="detail-gallery">${ALYA_IMG[p.ref] ? `<img class="detail-img" src="${ALYA_IMG[p.ref]}" alt="${p.name}">` : `<div class="detail-main">${p.emoji}</div>`}</div>
        <div class="detail-info">
          <h1>${p.name}</h1>
          <div class="detail-price">
            <span class="p">${CURRENCY}${fmtPrice(p.price)}</span>
            <span class="ttc">TAXE INCLUSE</span>
          </div>
          <button type="button" class="detail-fav ${fav?'is-fav':''}" id="detailFav">
            <svg class="fav-heart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-9.8-9.2C.6 8.6 2.4 5 5.7 5c2 0 3.3 1.1 4.3 2.4L12 9.6l2-2.2C15 6.1 16.3 5 18.3 5c3.3 0 5.1 3.6 3.5 6.8C19.5 16.1 12 21 12 21z"/></svg>
            <span class="fav-label">${fav?'Retirer des favoris':'Ajouter aux favoris'}</span>
          </button>
          <div class="detail-meta">
            <span><b>Référence :</b> ${p.ref}</span>
            <span><b>Catégorie :</b> ${p.cat}</span>
          </div>
        </div>
      </div>
      ${p.name.toLowerCase().includes("alya") ? `
      <div class="detail-desc">
        <h2>${ALYA_DESC.title}</h2>
        <p>${ALYA_DESC.intro}</p>
        <ul class="desc-points">
          ${ALYA_DESC.points.map(pt => `<li>${pt}</li>`).join("")}
        </ul>
        <div class="desc-tips">
          <div class="tips-title">${ALYA_DESC.tipsTitle}</div>
          <ol>${ALYA_DESC.tips.map(t => `<li>${t}</li>`).join("")}</ol>
        </div>
      </div>` : ""}
      <div class="spec-table">
        <div class="spec-row"><div>Catégorie</div><div>${p.cat}</div></div>
        <div class="spec-row"><div>Référence</div><div>${p.ref}</div></div>
      </div>
      <div class="rec-cats">
        <h2>Catégories recommandées</h2>
        <div class="rec-cats-row">
          ${recoCats.map(c => `<button type="button" class="rec-cat" data-cat="${c}">${c}</button>`).join("")}
        </div>
      </div>
      <div class="related">
        <h2>Vous aimerez aussi</h2>
        <div class="related-track">
          ${related.map(o => `
            <div class="card" data-idx="${o.idx}">
              <div class="thumb">${o.x.emoji}</div>
              <div class="body">
                <div class="name">${o.x.name}</div>
                <div class="ref">Ref. ${o.x.ref}</div>
                <div class="price-row"><span class="price"><span class="cur">${CURRENCY}</span>${fmtPrice(o.x.price)}</span></div>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </div>`;

  listViewEl.style.display = "none";
  detailViewEl.style.display = "block";
  mainCrumbEl.style.display = "none";
  window.scrollTo(0, 0);

  document.getElementById("detailBack").onclick = () => {
    if(history.state && history.state.view==="detail" && history.length>1) history.back();
    else closeDetail();
  };
  detailViewEl.querySelectorAll(".card").forEach(c => {
    c.onclick = () => openDetail(+c.dataset.idx);
  });
  detailViewEl.querySelectorAll(".crumb-link").forEach(l => {
    l.onclick = () => {
      if (l.dataset.action === "home") goHome();
      else goCat(l.dataset.cat);
    };
  });
  detailViewEl.querySelectorAll(".rec-cat").forEach(b => {
    b.onclick = () => goCat(b.dataset.cat);
  });
  const favBtn = document.getElementById("detailFav");
  if(favBtn){
    favBtn.onclick = () => {
      const added = toggleFav(p.ref);
      favBtn.classList.toggle("is-fav", added);
      favBtn.querySelector(".fav-label").textContent = added ? "Retirer des favoris" : "Ajouter aux favoris";
    };
  }
  if(record!==false) pushRoute();
}

const PROMOS = [
  {emoji:"🧸", name:"Jouet en peluche — promo semaine", price:4.99, group:"jouets"},
  {emoji:"🍿", name:"Snacks & bonbons — promo semaine", price:2.99, group:"alimentation"},
  {emoji:"🎁", name:"Article maison — promo semaine", price:1.99, group:"maison"}
];
let pIdx = 0;
const promoTrack = document.getElementById("promoTrack");
const promoDots = document.getElementById("promoDots");
function renderPromo(){
  promoTrack.innerHTML = PROMOS.map((p,i) =>
    `<div class="promo-slide p${i+1}" data-group="${p.group}"><div class="promo-badge"><span class="pb-big">BONS<br>PLANS</span><span class="pb-sub">${p.emoji}</span></div><div class="promo-info"><div class="p-name">${p.name}</div><div class="p-price">${CURRENCY}${fmtPrice(p.price)}</div></div></div>`
  ).join("");
  promoDots.innerHTML = PROMOS.map((_,i) => `<button data-i="${i}" class="${i===0?"active":""}"></button>`).join("");
  promoTrack.querySelectorAll(".promo-slide").forEach(s => {
    s.addEventListener("click", () => selectGroup(s.dataset.group));
  });
}
function showPromo(i){
  pIdx = (i + PROMOS.length) % PROMOS.length;
  promoTrack.style.transform = `translateX(-${pIdx*100}%)`;
  promoDots.querySelectorAll("button").forEach((d,k) => d.classList.toggle("active", k===pIdx));
}
renderPromo();
renderSidePromo();
document.getElementById("promoPrev").onclick = () => showPromo(pIdx-1);
document.getElementById("promoNext").onclick = () => showPromo(pIdx+1);
promoDots.onclick = e => { const b = e.target.closest("button"); if(b) showPromo(+b.dataset.i); };
setInterval(() => showPromo(pIdx+1), 4500);

search.addEventListener("input", () => { closeDetail(); page = 1; render(); });
sortEl.addEventListener("change", () => { page = 1; render(); });
sortDDBtn.addEventListener("click", e => {
  e.stopPropagation();
  sortDD.classList.toggle("open");
});
sortDDMenu.querySelectorAll("button").forEach(b => {
  b.addEventListener("click", () => {
    sortEl.value = b.dataset.val;
    sortDD.classList.remove("open");
    page = 1;
    render();
  });
});
document.addEventListener("click", e => {
  if(!sortDD.contains(e.target)) sortDD.classList.remove("open");
});
const viewSwitch = document.getElementById("viewSwitch");
viewSwitch.addEventListener("click", e => {
  const b = e.target.closest("button");
  if(!b) return;
  viewSwitch.querySelectorAll("button").forEach(x => x.classList.toggle("active", x===b));
  grid.classList.remove("compact","dense","wide","list");
  if(b.dataset.view !== "grid") grid.classList.add(b.dataset.view);
});
const homeBrand = document.querySelector('[data-action="home"]');
if(homeBrand) homeBrand.addEventListener("click", goHome);
const bonsBtn = document.querySelector('[data-action="bonsplans"]');
if(bonsBtn) bonsBtn.addEventListener("click", goBonsPlans);
const under1All = document.getElementById("under1All");
if(under1All) under1All.addEventListener("click", goUnder1E);
const backTop = document.getElementById("backTop");
if(backTop){
  const onBackTopScroll = () => backTop.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", onBackTopScroll, {passive:true});
  backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  onBackTopScroll();
}
mainCrumbEl.querySelector(".crumb-link").onclick = goHome;
grid.addEventListener("click", e => {
  const c = e.target.closest(".card");
  if (c) openDetail(+c.dataset.idx);
});
document.querySelectorAll(".hero-mini[data-group]").forEach(el => {
  el.addEventListener("click", () => selectGroup(el.dataset.group));
});
renderVedettes();
renderTheme();
renderPromos();
renderUnder1();
renderSideCats();
renderRecos();
renderCats();
render();

window.addEventListener("popstate", e => applyState(e.state));
history.replaceState(routeState("home","all",null,null,false), "", "#/");