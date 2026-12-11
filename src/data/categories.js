// 20 EliteMart categories. "kw" = keywords used to fetch a matching photograph.
const c = (slug, name, desc, kw) => ({ slug, name, desc, kw });
export const categories = [
  c("fruits-vegetables", "Fruits & Vegetables", "Farm-fresh fruits and everyday vegetables.", "vegetables,fruits"),
  c("dairy-bread-eggs", "Dairy, Bread & Eggs", "Milk, curd, paneer, bread and eggs.", "milk,eggs,bread"),
  c("rice-atta-dal", "Rice, Atta & Dal", "Staples for the monthly stock-up.", "rice,lentils"),
  c("oil-ghee-masala", "Oil, Ghee & Masala", "Cooking oils, ghee and spices.", "spices,oil"),
  c("snacks-munchies", "Snacks & Munchies", "Chips, namkeen, noodles and popcorn.", "snacks,chips"),
  c("cold-drinks-juices", "Cold Drinks & Juices", "Soft drinks, juices and water.", "juice,soda"),
  c("breakfast-sauces", "Breakfast & Sauces", "Cereals, spreads, jams and sauces.", "cereal,jam"),
  c("instant-frozen", "Instant & Frozen Food", "Ready-to-cook and frozen favourites.", "frozen,fries"),
  c("bakery-biscuits", "Bakery & Biscuits", "Biscuits, cookies, buns and muffins.", "biscuits,cookies"),
  c("tea-coffee", "Tea & Coffee", "Tea leaves, coffee and green tea.", "tea,coffee"),
  c("sweet-tooth", "Sweet Tooth", "Chocolates, candy and Indian sweets.", "chocolate,sweets"),
  c("personal-care", "Personal Care", "Oral care, hair care and grooming.", "toothpaste,shampoo"),
  c("bath-body", "Bath & Body", "Soaps, lotions and deodorants.", "soap,lotion"),
  c("beauty-cosmetics", "Beauty & Cosmetics", "Face care and makeup essentials.", "makeup,cosmetics"),
  c("baby-care", "Baby Care", "Diapers, wipes and baby food.", "baby,diaper"),
  c("household", "Household Essentials", "Bulbs, batteries and home basics.", "household,bulb"),
  c("cleaning", "Cleaning Supplies", "Detergents and surface cleaners.", "detergent,cleaning"),
  c("kitchen-dining", "Kitchen & Dining", "Foils, containers and bottles.", "kitchen,container"),
  c("pet-care", "Pet Care", "Food and treats for dogs and cats.", "dog,cat,pet"),
  c("health-wellness", "Health & Wellness", "ORS, vitamins and first-aid.", "vitamins,medicine"),
];
export const getCategory = (slug) => categories.find((x) => x.slug === slug);
export const cities = ["Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Delhi", "Pune"];
