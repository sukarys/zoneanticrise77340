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