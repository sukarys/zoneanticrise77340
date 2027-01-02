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