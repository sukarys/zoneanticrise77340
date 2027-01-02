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