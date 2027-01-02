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