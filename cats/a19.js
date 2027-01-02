      <div class="spec-table">
        <div class="spec-row"><div>Catégorie</div><div>${p.cat}</div></div>
        <div class="spec-row"><div>Référence</div><div>${p.ref}</div></div>
      </div>
      <div class="rec-cats">
        <h2>Catégories recommandées</h2>
        <div class="rec-cats-row">
          ${recoCats.map(c => `<button type="button" class="rec-cat" data-cat="${c}">${c}</button>`).join("")}
        </div>
      </div>
      <div class="related">
        <h2>Vous aimerez aussi</h2>
        <div class="related-track">
          ${related.map(o => `
            <div class="card" data-idx="${o.idx}">
              <div class="thumb">${o.x.emoji}</div>
              <div class="body">
                <div class="name">${o.x.name}</div>
                <div class="ref">Ref. ${o.x.ref}</div>
                <div class="price-row"><span class="price"><span class="cur">${CURRENCY}</span>${fmtPrice(o.x.price)}</span></div>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </div>`;

  listViewEl.style.display = "none";
  detailViewEl.style.display = "block";
  mainCrumbEl.style.display = "none";
  window.scrollTo(0, 0);

  document.getElementById("detailBack").onclick = () => {
    if(history.state && history.state.view==="detail" && history.length>1) history.back();
    else closeDetail();
  };
  detailViewEl.querySelectorAll(".card").forEach(c => {
    c.onclick = () => openDetail(+c.dataset.idx);
  });
  detailViewEl.querySelectorAll(".crumb-link").forEach(l => {
    l.onclick = () => {
      if (l.dataset.action === "home") goHome();
      else goCat(l.dataset.cat);
    };
  });
  detailViewEl.querySelectorAll(".rec-cat").forEach(b => {
    b.onclick = () => goCat(b.dataset.cat);
  });
  const favBtn = document.getElementById("detailFav");
  if(favBtn){
    favBtn.onclick = () => {
      const added = toggleFav(p.ref);
      favBtn.classList.toggle("is-fav", added);
      favBtn.querySelector(".fav-label").textContent = added ? "Retirer des favoris" : "Ajouter aux favoris";
    };
  }
  if(record!==false) pushRoute();
}