const recoTrack= document.getElementById("recoTrack");

const CAT_EMOJI = {};
PRODUCTS.forEach(p => { CAT_EMOJI[p.cat] = p.emoji; });

const TREE = [
  {id:"all", label:"Tous", short:"Tous", icon:"🏠", photo:"", badge:"", children:[]},
  {id:"cuisine", label:"Cuisine & art de la table", short:"Cuisine", icon:"🍲", photo:"", badge:"", children:["Matériel de cuisine"]},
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

function routeState(view, group, cat, idx, bons, kw){
  return {view:view, group:group, cat:cat||null, idx:idx, bons:!!bons, kw:kw||""};
}
function hashFromState(s){
  if(s.view==="detail") return "/p/"+s.idx;
  if(s.view==="home") return "/";
  if(s.bons) return "/bons-plans";
  return "/g/"+s.group+(s.cat?"/"+encodeURIComponent(s.cat):"");
}
function currentState(){
  return routeState(
    detailViewEl.style.display==="block" ? "detail" : (homeHero.style.display==="block" ? "home" : "list"),
    activeGroup, activeCat, detailIdx, bonsPlans, search.value.trim()
  );
}
function pushRoute(){
  history.pushState(currentState(), "", "#" + hashFromState(currentState()));
}
function replaceRoute(){
  history.replaceState(currentState(), "", "#" + hashFromState(currentState()));
}