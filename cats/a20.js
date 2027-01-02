const PROMOS = [
  {emoji:"🧸", name:"Jouet en peluche — promo semaine", price:4.99, group:"jouets"},
  {emoji:"🍿", name:"Snacks & bonbons — promo semaine", price:2.99, group:"alimentation"},
  {emoji:"🎁", name:"Article maison — promo semaine", price:1.99, group:"maison"}
];
let pIdx = 0;
const promoTrack = document.getElementById("promoTrack");
const promoDots = document.getElementById("promoDots");
function renderPromo(){
  promoTrack.innerHTML = PROMOS.map((p,i) =>
    `<div class="promo-slide p${i+1}" data-group="${p.group}"><div class="promo-badge"><span class="pb-big">BONS<br>PLANS</span><span class="pb-sub">${p.emoji}</span></div><div class="promo-info"><div class="p-name">${p.name}</div><div class="p-price">${CURRENCY}${fmtPrice(p.price)}</div></div></div>`
  ).join("");
  promoDots.innerHTML = PROMOS.map((_,i) => `<button data-i="${i}" class="${i===0?"active":""}"></button>`).join("");
  promoTrack.querySelectorAll(".promo-slide").forEach(s => {
    s.addEventListener("click", () => selectGroup(s.dataset.group));
  });
}
function showPromo(i){
  pIdx = (i + PROMOS.length) % PROMOS.length;
  promoTrack.style.transform = `translateX(-${pIdx*100}%)`;
  promoDots.querySelectorAll("button").forEach((d,k) => d.classList.toggle("active", k===pIdx));
}
renderPromo();
renderSidePromo();
document.getElementById("promoPrev").onclick = () => showPromo(pIdx-1);
document.getElementById("promoNext").onclick = () => showPromo(pIdx+1);
promoDots.onclick = e => { const b = e.target.closest("button"); if(b) showPromo(+b.dataset.i); };
setInterval(() => showPromo(pIdx+1), 4500);

search.addEventListener("input", () => { closeDetail(); page = 1; render(); replaceRoute(); });
sortEl.addEventListener("change", () => { page = 1; render(); });
sortDDBtn.addEventListener("click", e => {
  e.stopPropagation();
  sortDD.classList.toggle("open");
});
sortDDMenu.querySelectorAll("button").forEach(b => {
  b.addEventListener("click", () => {
    sortEl.value = b.dataset.val;
    sortDD.classList.remove("open");
    page = 1;
    render();
  });
});
document.addEventListener("click", e => {
  if(!sortDD.contains(e.target)) sortDD.classList.remove("open");
});
const viewSwitch = document.getElementById("viewSwitch");
viewSwitch.addEventListener("click", e => {
  const b = e.target.closest("button");
  if(!b) return;
  viewSwitch.querySelectorAll("button").forEach(x => x.classList.toggle("active", x===b));
  grid.classList.remove("compact","dense","wide","list");
  if(b.dataset.view !== "grid") grid.classList.add(b.dataset.view);
});
const homeBrand = document.querySelector('[data-action="home"]');
if(homeBrand) homeBrand.addEventListener("click", goHome);
const bonsBtn = document.querySelector('[data-action="bonsplans"]');
if(bonsBtn) bonsBtn.addEventListener("click", goBonsPlans);
const under1All = document.getElementById("under1All");
if(under1All) under1All.addEventListener("click", goUnder1E);
const backTop = document.getElementById("backTop");
if(backTop){
  const onBackTopScroll = () => backTop.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", onBackTopScroll, {passive:true});
  backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  onBackTopScroll();
}
mainCrumbEl.querySelector(".crumb-link").onclick = goHome;
grid.addEventListener("click", e => {
  const c = e.target.closest(".card");
  if (c) openDetail(+c.dataset.idx);
});
document.querySelectorAll(".hero-mini[data-group]").forEach(el => {
  el.addEventListener("click", () => selectGroup(el.dataset.group));
});
renderVedettes();
renderTheme();
renderPromos();
renderUnder1();
renderSideCats();
renderRecos();
renderCats();
render();

window.addEventListener("popstate", e => applyState(e.state));
history.replaceState(routeState("home","all",null,null,false), "", "#/");