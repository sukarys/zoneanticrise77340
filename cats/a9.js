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