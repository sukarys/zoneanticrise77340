const CAT_MAP = [
  ["Matériel de cuisine", [... CAT_1a, ... CAT_1b, ... CAT_1c, ... CAT_1d, ... CAT_1e, ... CAT_1f, ... CAT_1g, ... CAT_1h, ... CAT_1i, ... CAT_1j, ... CAT_1k, ... CAT_1l]],
  ["Alimentation & snacks", [... CAT_2a, ... CAT_2b, ... CAT_2c]],
  ["Produits de ménage", [... CAT_3a, ... CAT_3b, ... CAT_3c, ... CAT_3d, ... CAT_3e, ... CAT_3f, ... CAT_3g]],
  ["Hygiène & beauté", [... CAT_4a, ... CAT_4b, ... CAT_4c, ... CAT_4d, ... CAT_4e]],
  ["Parfumerie", [... CAT_5a, ... CAT_5b, ... CAT_5c]],
  ["Textile & hiver", CAT_6a],
  ["Linge de maison", [... CAT_7a, ... CAT_7b, ... CAT_7c, ... CAT_7d, ... CAT_7e]],
  ["Maison & loisirs", [... CAT_8a, ... CAT_8b, ... CAT_8c, ... CAT_8d, ... CAT_8e, ... CAT_8f, ... CAT_8g, ... CAT_8h]],
  ["Jouets & peluches", [... CAT_9a, ... CAT_9b, ... CAT_9c, ... CAT_9d, ... CAT_9e, ... CAT_9f, ... CAT_9g, ... CAT_9h, ... CAT_9i, ... CAT_9j, ... CAT_9k, ... CAT_9l]]
];
const PRODUCTS = CAT_MAP.flatMap(([cat, arr]) =>
  arr.map(p => ({ cat, emoji: p.emoji, name: p.name, ref: p.ref, price: p.price }))
);