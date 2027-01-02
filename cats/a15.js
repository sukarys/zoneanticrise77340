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