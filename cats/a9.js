function fmtPrice(n){ return n.toFixed(2); }

function getFavs(){
  try { return JSON.parse(localStorage.getItem("za_favoris")) || []; } catch(e) { return []; }
}
function isFav(ref){ return getFavs().includes(ref); }
function toggleFav(ref){
  const f = getFavs();
  const i = f.indexOf(ref);
  if(i >= 0){ f.splice(i, 1); } else { f.push(ref); }
  localStorage.setItem("za_favoris", JSON.stringify(f));
  return i < 0;
}