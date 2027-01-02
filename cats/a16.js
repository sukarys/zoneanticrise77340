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