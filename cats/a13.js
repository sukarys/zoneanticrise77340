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