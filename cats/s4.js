document.body.insertAdjacentHTML('beforeend', `              <button type="button" data-view="list" title="Liste" aria-label="Liste"><svg viewBox="0 0 18 18"><rect x="2" y="3" width="14" height="1.8" rx="1"/><rect x="2" y="8.1" width="14" height="1.8" rx="1"/><rect x="2" y="13.2" width="14" height="1.8" rx="1"/></svg></button>
            </div>
            <div class="sort-bar">
              <label>Trier par :</label>
              <div class="dd" id="sortDD">
                <button type="button" class="dd-btn" id="sortDDBtn">
                  <span id="sortDDLabel">Pertinence</span>
                  <span class="dd-arrow">▾</span>
                </button>
                <div class="dd-menu" id="sortDDMenu">
                  <button type="button" data-val="pertinence">Pertinence</button>
                  <button type="button" data-val="name-asc">Nom, A à Z</button>
                  <button type="button" data-val="name-desc">Nom, Z à A</button>
                  <button type="button" data-val="price-asc">Prix, croissant</button>
                  <button type="button" data-val="price-desc">Prix, décroissant</button>
                </div>
              </div>
              <select id="sortSelect" hidden>
                <option value="pertinence">Pertinence</option>
                <option value="name-asc">Nom, A à Z</option>
                <option value="name-desc">Nom, Z à A</option>
                <option value="price-asc">Prix, croissant</option>
                <option value="price-desc">Prix, décroissant</option>
              </select>
            </div>
          </div>
          <section class="grid" id="grid"></section>
          <div class="pagination" id="pagination" aria-label="Pagination"></div>
          <div class="empty" id="empty" style="display:none">Aucun produit ne correspond à votre recherche.</div>
        </div>
        <section class="recos">
          <h2 class="section-title">Vous aimerez aussi</h2>
          <div class="promos-track" id="recoTrack"></div>
        </section>
      </div>
    </div>
  </div>
  <div id="detailView" style="display:none"></div>
</main>

<footer>
  <div class="wrap">`);