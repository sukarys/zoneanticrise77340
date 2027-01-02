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