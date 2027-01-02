function pageNumbers(cur, total){
  if(total <= 7) return Array.from({length: total}, (_, i) => i+1);
  const keep = new Set([1, 2, cur-1, cur, cur+1, total-1, total].filter(n => n>=1 && n<=total));
  const arr = [...keep].sort((a,b)=>a-b);
  const out = [];
  arr.forEach((n, i) => {
    if(i>0 && n - arr[i-1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

function goPage(p){
  page = Math.max(1, p);
  render();
  grid.scrollIntoView({behavior:"smooth", block:"start"});
}