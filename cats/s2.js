document.body.insertAdjacentHTML('beforeend', `        <section class="promo" aria-label="Promotions de la semaine">
          <div class="promo-viewport" id="promoViewport">
            <div class="promo-track" id="promoTrack"></div>
            <button class="promo-arrow prev" id="promoPrev" aria-label="Précédent">‹</button>
            <button class="promo-arrow next" id="promoNext" aria-label="Suivant">›</button>
            <div class="promo-dots" id="promoDots"></div>
          </div>
        </section>
      </div>
      <div class="hero-side hero-right">
        <div class="hero-mini h3" data-group="hygiene">
          <div class="hm-badge">€2.99</div>
          <div class="hm-emoji">🧴</div>
          <div class="hm-title">Hygiène & beauté</div>
        </div>
        <div class="hero-mini h4" data-group="jouets">
          <div class="hm-badge">€4.99</div>
          <div class="hm-emoji">🧸</div>
          <div class="hm-title">Jouets & peluches</div>
        </div>
      </div>
    </div>

    <section class="vedettes" aria-label="Catégories vedettes">
      <div class="vedette-head"><h2 class="section-title">Catégories vedettes</h2></div>
      <div class="vedette-track" id="vedetteTrack"></div>
    </section>

    <section class="theme-banner" id="themeBanner"></section>

    <section class="under1" aria-label="Produits à moins de 1 €">
      <div class="under1-head">
        <div>
          <h2 class="section-title">Une avalanche de produits à moins de 1 € !</h2>
          <p class="under1-sub">Faites-vous plaisir, sans compter.</p>
        </div>
        <button class="under1-all" id="under1All" type="button">Afficher tous les produits ›</button>
      </div>
      <div class="promos-track" id="under1Track"></div>
    </section>

    <section class="promos" aria-label="Sélection du magasin">
      <h2 class="section-title">Nouveautés de la semaine</h2>
      <div class="promos-track" id="promosTrack"></div>
    </section>
    </div><!-- /homeHero -->

    <div id="resultLayout" class="result-layout">
      <aside class="side-bar">
        <div class="side-promo sp1" id="sidePromo"></div>
        <div class="side-cats">
          <h3 class="side-title">Catégories populaires</h3>
          <div id="sideCats"></div>
        </div>
      </aside>`);