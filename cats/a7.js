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