const AFFINITY = {
  "Alimentation & snacks": ["Matériel de cuisine", "Maison & loisirs", "Jouets & peluches"],
  "Matériel de cuisine": ["Alimentation & snacks", "Maison & loisirs", "Linge de maison"],
  "Hygiène & beauté": ["Parfumerie", "Produits de ménage"],
  "Parfumerie": ["Hygiène & beauté", "Maison & loisirs"],
  "Produits de ménage": ["Linge de maison", "Hygiène & beauté"],
  "Linge de maison": ["Textile & hiver", "Maison & loisirs", "Produits de ménage"],
  "Textile & hiver": ["Linge de maison", "Hygiène & beauté"],
  "Maison & loisirs": ["Matériel de cuisine", "Linge de maison", "Jouets & peluches"],
  "Jouets & peluches": ["Alimentation & snacks", "Maison & loisirs"]
};
function buildRelated(i, cat){
  const out = [];
  const used = new Set([i]);
  const pushFrom = (c, n) => {
    let added = 0;
    PRODUCTS.forEach((x, idx) => {
      if (added >= n || used.has(idx) || x.cat !== c) return;
      used.add(idx); out.push({x, idx}); added++;
    });
  };
  pushFrom(cat, 6);
  (AFFINITY[cat] || []).forEach(ac => pushFrom(ac, 3));
  if (out.length < 12) {
    PRODUCTS.forEach((x, idx) => {
      if (out.length >= 12) return;
      if (!used.has(idx)) { used.add(idx); out.push({x, idx}); }
    });
  }
  return out.slice(0, 12);
}