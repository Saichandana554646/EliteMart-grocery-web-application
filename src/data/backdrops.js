// Cinematic background photos. Key -> search phrase (used by scripts/fetch-images.mjs).
export const backdropQueries = {
  "hero-produce": "vegetable market stall", "hero-dairy": "breakfast milk bread table", "hero-pantry": "grains spices pantry", "hero-snacks": "snacks assortment",
  "backdrop-market": "supermarket fresh produce aisle", "backdrop-fruits": "fruit market display", "backdrop-vegetables": "vegetables market display",
  "backdrop-dairy": "dairy products cheese milk", "backdrop-bakery": "bakery bread display", "backdrop-pantry": "rice lentils grains", "backdrop-spices": "Indian spices market",
  "backdrop-snacks": "snack food assortment", "backdrop-drinks": "juice bottles drinks", "backdrop-care": "personal care cosmetics products", "backdrop-skincare": "skincare products flatlay",
  "backdrop-household": "cleaning products household", "backdrop-kitchen": "modern kitchen utensils", "backdrop-offers": "grocery shopping basket",
};
const groups = {
  fresh: ["backdrop-fruits", "backdrop-vegetables", "backdrop-market"], dairy: ["backdrop-dairy", "backdrop-bakery"], pantry: ["backdrop-pantry", "backdrop-spices"],
  snacks: ["backdrop-snacks", "backdrop-drinks"], care: ["backdrop-care", "backdrop-skincare"], home: ["backdrop-household", "backdrop-kitchen"],
};
const of = {
  "fruits-vegetables": "fresh", "dairy-bread-eggs": "dairy", "bakery-biscuits": "dairy", "rice-atta-dal": "pantry", "oil-ghee-masala": "pantry", "breakfast-sauces": "pantry",
  "instant-frozen": "pantry", "snacks-munchies": "snacks", "cold-drinks-juices": "snacks", "tea-coffee": "snacks", "sweet-tooth": "snacks", "personal-care": "care",
  "bath-body": "care", "beauty-cosmetics": "care", "baby-care": "care", "health-wellness": "care", household: "home", cleaning: "home", "kitchen-dining": "home", "pet-care": "home",
};
export const keysForCategory = (slug) => groups[of[slug]] || groups.fresh;
export const pageKeys = { categories: ["backdrop-market", "backdrop-fruits", "backdrop-vegetables"], offers: ["backdrop-offers", "backdrop-market"] };
