document.body.insertAdjacentHTML('beforeend', `<header class="topbar">
  <div class="wrap">
    <div class="brand" data-action="home" role="button" title="Retour à l'accueil">
      <div class="logo"><div class="logo-inner">🛒</div></div>
      <div class="brand-slogan">
        <span class="b1">BONS PLANS</span>
        <span class="b2">PRIX FOUS</span>
        <span class="brand-name">Zone Anticrise 77340</span>
      </div>
    </div>
    <label class="search-box">
      <input id="search" type="text" placeholder="Rechercher un produit ou une référence…">
      <button class="go" type="button" aria-label="Rechercher">🔍</button>
    </label>
    <div class="top-actions">
      <button class="action" type="button" data-action="bonsplans"><span class="ic">🏷️</span>Bons plans</button>
      <a class="action" href="https://www.google.com/maps/search/?api=1&query=Naumy+Pontault-Combault%2C+Ccial+Carr%C3%A9%2C+77340+Pontault-Combault" target="_blank" rel="noopener"><span class="ic">📍</span>Nos magasins</a>
      <span class="action user"><span class="ic">👤</span>Compte</span>
    </div>
  </div>
  <div class="topbar-info">
    <div class="wrap">
      <span>🕐 09:30 – 19:30 · Tous les jours</span>
      <a href="tel:+33170330698">📞 01 70 33 06 98</a>
      <span>🎄 Fermé uniquement Noël et Jour de l'An</span>
      <a href="https://www.google.com/maps/search/?api=1&query=Naumy+Pontault-Combault%2C+Ccial+Carr%C3%A9%2C+77340+Pontault-Combault" target="_blank" rel="noopener">📍 Naumy Pontault-Combault, Ccial Carré, 77340 Pontault-Combault</a>
    </div>
  </div>
</header>

<nav class="cats-bar">
  <div class="wrap" id="cats"></div>
</nav>

<main class="wrap">
  <div id="listView">
    <div id="homeHero">
    <div class="hero-grid">
      <div class="hero-side hero-left">
        <div class="hero-mini h1" data-group="maison">
          <div class="hm-badge">€1.99</div>
          <div class="hm-emoji">🎁</div>
          <div class="hm-title">Bons plans maison</div>
        </div>
        <div class="hero-mini h2" data-group="alimentation">
          <div class="hm-badge">€3.49</div>
          <div class="hm-emoji">🍿</div>
          <div class="hm-title">Snacks & boissons</div>
        </div>
      </div>
      <div class="hero-main">`);