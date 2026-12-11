// Compact seed list. Format per row: brand|name|unit|price|mrp|photo keywords
// "# slug" lines switch category. Prices are approximate demo prices in INR.
const RAW = `
# fruits-vegetables
Elite Fresh|Fresh Bananas|1 dozen|60|70|banana
Elite Fresh|Fresh Tomatoes|500 g|20|25|tomato
Elite Fresh|Fresh Onions|1 kg|45|55|onion
Elite Fresh|Shimla Apples|1 kg|160|180|apple
Elite Fresh|Green Grapes|500 g|65|75|grapes
Elite Fresh|Alphonso Mango|1 kg|180|220|mango
Elite Fresh|Potato|1 kg|35|40|potatoes
Elite Fresh|Carrot|500 g|35|40|carrot
Elite Fresh|Spinach|1 bunch|25|30|spinach
Elite Fresh|Capsicum|500 g|45|55|bell,pepper
# dairy-bread-eggs
Amul|Taaza Milk|500 ml|33|35|milk,glass
Heritage|Total Curd|400 g|40|45|yogurt
Amul|Butter|100 g|58|62|butter
Amul|Fresh Paneer|200 g|95|105|paneer
Hello|Brown Eggs|12 pcs|84|96|eggs
Britannia|Brown Bread|400 g|50|55|bread,loaf
Heritage|Cheese Slices|200 g|130|145|cheese,slices
# rice-atta-dal
Aashirvaad|Whole Wheat Atta|5 kg|265|295|wheat,flour
India Gate|Basmati Rice|1 kg|135|155|basmati,rice
Tata Sampann|Toor Dal|1 kg|165|185|lentils,dal
Tata Sampann|Moong Dal|1 kg|130|145|mung,beans
Tata|Salt|1 kg|28|30|salt
Madhur|Sugar|1 kg|52|58|sugar
Tata Sampann|Besan|500 g|62|70|gram,flour
# oil-ghee-masala
Fortune|Sunflower Oil|1 L|135|155|sunflower,oil
Amul|Pure Ghee|500 ml|295|320|ghee
Everest|Turmeric Powder|100 g|32|36|turmeric
MDH|Garam Masala|100 g|88|95|garam,masala
Catch|Red Chilli Powder|100 g|55|60|chili,powder
Saffola|Gold Rice Bran Oil|1 L|175|195|cooking,oil
Patanjali|Mustard Oil|1 L|165|180|mustard,oil
# snacks-munchies
Maggi|Masala Noodles|70 g|14|15|instant,noodles
Lay's|Classic Salted Chips|50 g|20|20|potato,chips
Kurkure|Masala Munch|90 g|20|20|crunchy,snack
Haldiram's|Aloo Bhujia|200 g|55|60|namkeen
Act II|Butter Popcorn|99 g|35|40|popcorn
Bingo|Mad Angles|66 g|20|20|nachos
# cold-drinks-juices
Coca-Cola|Soft Drink|750 ml|40|45|cola,bottle
Pepsi|Soft Drink|750 ml|40|45|pepsi,soda
Real|Pomegranate Juice|1 L|110|125|orange,juice
Frooti|Mango Drink|600 ml|40|45|mango,juice
Bisleri|Soda Sparkling Water|1 L|20|20|water,bottle
Sprite|Lemon Drink|750 ml|40|45|lemon,soda
# breakfast-sauces
Kellogg's|Corn Flakes|475 g|195|220|cornflakes
Quaker|Rolled Oats|1 kg|190|215|oats
9am|Mixed Fruit Jam|500 g|160|175|jam,jar
Maggi|Hot & Sweet Tomato Chilli Sauce|1 kg|150|165|ketchup
Sundrop|Peanut Butter|400 g|190|210|peanut,butter
Dr Oetker|Veg Mayonnaise|250 g|85|95|mayonnaise
Dabur|Honey|500 g|215|245|honey,jar
# instant-frozen
McCain|French Fries|420 g|125|140|french,fries
Safal|Frozen Green Peas|500 g|85|95|green,peas
Venky's|Chicken Nuggets|250 g|160|175|nuggets
Gits|Gulab Jamun Mix|200 g|90|100|gulab,jamun
Knorr|Tomato Soup|53 g|60|65|tomato,soup
Tawa|Plain Paratha|5 pcs|95|110|paratha
# bakery-biscuits
Britannia|Good Day Biscuits|200 g|40|45|butter,cookies
Parle|Parle-G Biscuits|800 g|85|90|biscuits,tea
Oreo|Chocolate Cream Biscuits|120 g|40|45|oreo
Parle|Hide & Seek|100 g|35|40|chocolate,cookies
Britannia|Toast Rusk|300 g|60|65|rusk,toast
The Baker's Dozen|Choco Chip Muffin|2 pcs|70|80|muffin
Elite Bakery|Burger Buns|4 pcs|45|50|burger,bun
# tea-coffee
Tata Tea|Gold Tea|500 g|285|310|tea,leaves
Brooke Bond|Red Label Tea|250 g|130|145|black,tea
Nescafe|Classic Instant Coffee|100 g|330|365|instant,coffee
Bru|Instant Coffee|100 g|280|300|coffee,beans
Lipton|Green Tea Bags|25 bags|150|170|green,tea
# sweet-tooth
Cadbury|Dairy Milk|52 g|50|55|chocolate,bar
Haldiram's|Kaju Katli|250 g|260|290|kaju,katli
Ferrero|Rocher Gift Box|16 pcs|599|650|ferrero
Haldiram's|Soan Papdi|250 g|130|145|indian,sweet
Nestle|KitKat|4 fingers|40|45|wafer,chocolate
Mentos|Candy Roll|1 roll|15|15|candy
# personal-care
Colgate|Strong Teeth Toothpaste|200 g|105|115|toothpaste
Dove|Intense Repair Shampoo|340 ml|295|340|shampoo,bottle
Dettol|Liquid Handwash|200 ml|99|110|handwash
Gillette|Guard Razor|1 pc|25|30|razor
Parachute|Coconut Oil|500 ml|215|240|coconut,oil
Oral-B|Soft Toothbrush|2 pcs|60|70|toothbrush
# bath-body
Dove|Serum Bar|3 x 100 g|165|180|soap,bar
Lux|Soft Touch Soap|4 x 100 g|150|170|bath,soap
Nivea|Body Lotion|400 ml|340|399|body,lotion
Pears|Glycerin Soap|3 x 75 g|140|160|glycerin,soap
Fogg|Deodorant Spray|150 ml|199|225|deodorant
Vaseline|Petroleum Jelly|100 ml|85|95|petroleum,jelly
# beauty-cosmetics
Lakme|Eyeconic Kajal|0.35 g|150|170|kajal,eyeliner
Maybelline|Colour Show Lipstick|3.9 g|349|399|lipstick
Garnier|Men Face Wash|100 g|185|210|face,wash
Himalaya|Neem Face Scrub|100 ml|125|140|neem,facewash
Nivea|Soft Gel Moisturizer|100 ml|120|135|face,cream
Lakme|Compact Powder|9 g|225|260|compact,powder
# baby-care
Pampers|Diaper Pants (M)|56 pcs|1099|1299|baby,diaper
Johnson's|Baby Wipes|72 pcs|199|230|baby,wipes
Johnson's|Baby Shampoo|200 ml|185|205|baby,shampoo
Cerelac|Wheat Baby Cereal|300 g|245|265|baby,food
Johnson's|Baby Lotion|200 ml|195|215|baby,lotion
# household
Philips|LED Bulb 9W|1 pc|99|130|led,bulb
Duracell|AA Batteries|4 pcs|160|180|batteries
Origami|Facial Tissues|100 pulls|70|80|tissue,box
Good Knight|Mosquito Refill|1 pc|80|90|mosquito,repellent
Godrej Aer|Air Freshener|270 ml|199|230|air,freshener
Goldmedal|Extension Cord|4 sockets|299|360|extension,cord
# cleaning
Surf Excel|Matic Detergent|2 kg|399|460|laundry,detergent
Vim|Dishwash Gel|500 ml|105|115|dishwash,liquid
Lizol|Floor Cleaner|975 ml|199|225|floor,cleaner
Harpic|Toilet Cleaner|500 ml|99|110|toilet,cleaner
Colin|Glass Cleaner|500 ml|95|105|glass,cleaner
Scotch-Brite|Scrub Pad|3 pcs|55|60|scrub,sponge
Shalimar|Garbage Bags|30 pcs|80|90|garbage,bags
# kitchen-dining
Zep|Aluminium Foil|9 m|79|90|aluminium,foil
Ezee|Cling Wrap|30 m|85|95|cling,wrap
Flair|Steel Water Bottle|1 L|299|350|steel,bottle
Cello|Food Containers|3 pcs|249|300|food,container
Beco|Reusable Kitchen Towel|2 rolls|110|125|paper,towel
# pet-care
Pedigree|Adult Dog Food|3 kg|649|720|dog,food
Whiskas|Adult Cat Food|1.2 kg|399|450|cat,food
Pedigree|Dentastix|7 pcs|180|200|dog,treat
Foodie Puppies|Cat Litter|5 kg|299|340|cat,litter
Hachi Wilson|Dog Shampoo|200 ml|220|250|dog,bath
# health-wellness
Prolyte|ORS Mixed Fruit|4 pcs|40|45|electrolyte,drink
Dabur|Chyawanprash|500 g|245|270|ayurvedic,herbal
Dettol|Antiseptic Liquid|125 ml|85|95|antiseptic
Revital|Men Multivitamin|30 caps|335|380|vitamin,capsules
Hansaplast|Washproof Bandages|20 strips|55|60|bandage
Glucon-D|Nimbu Pani Energy Drink|500 g|140|155|glucose,powder
# fruits-vegetables
Elite Fresh|Thai Guava|500 g|60|75|guava
Elite Fresh|Strawberry Mahabaleshwar|250 g|90|110|strawberry
`;

let cat = "";
export const seedProducts = RAW.trim().split("\n").flatMap((line, i) => {
  if (line.startsWith("# ")) { cat = line.slice(2); return []; }
  const [brand, name, unit, price, mrp, kw] = line.split("|");
  const id = i + 1;
  const full = brand.startsWith("Elite") ? name : `${brand} ${name}`;
  const p = +price, m = +mrp;
  return [{
    id, name: full, brand, category: cat, unit, price: p, originalPrice: m,
    discount: Math.round(((m - p) / m) * 100),
    rating: +(3.8 + ((id * 7) % 12) / 10).toFixed(1),
    stock: id % 13 === 0 ? 0 : 5 + ((id * 3) % 40),
    popularity: (id * 37) % 100, isNew: id % 5 === 0,
    photoQuery: kw.split(",").join(" "),
    image: null, // real photo comes from imageManifest.json (see utils/images.js)
    description: `${full} from ${brand}. Quality checked and packed for delivery in about 30 minutes (simulated demo delivery).`,
  }];
});
