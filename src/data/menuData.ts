import { MenuCategory, MenuItem, MenuSection } from "@/types";

export type { MenuSection };

export const POLICY_NOTE =
  "Prices include all taxes; all prices are subject to a 12% service charge.";

export const menuCategories: MenuCategory[] = [
  { id: "starters-bowls", name: "Appetizers, Soups & Bowls" },
  { id: "sushi-classics", name: "Nigiri, Sashimi & Ura Maki" },
  { id: "rolls-combos", name: "Rolls, Temaki & Combos" },
  { id: "mains-desserts", name: "Seafood, Pasta & Dessert" },
  { id: "beverages-wine", name: "Beverages & Wine" },
  { id: "cocktails-shoots", name: "Cocktails, Mocktails & Shoots" },
];

export const menuSectionsData: MenuSection[] = [
  {
    id: "appetizers",
    categoryId: "starters-bowls",
    title: "Appetizers",
    items: [
      {
        name: "Edamame",
        category: "starters-bowls",
        price: "€5.00",
        desc: "sea salt",
        image: "/images/menu/edamame-salt.JPEG",
      },
      {
        name: "Edamame",
        category: "starters-bowls",
        price: "€5.00",
        desc: "sweet sherry sauce",
        image: "/images/menu/edamame-sweet-sherry.JPEG",
      },
      {
        name: "Crackers",
        category: "starters-bowls",
        price: "€4.00",
        desc: "with teriyaki sauce",
        image: "/images/menu/crackers.JPEG",
      },

      {
        name: "Panko Salmon",
        category: "starters-bowls",
        price: "€8.00",
        desc: "green onion & spicy/ouzo sauce",
        image: "/images/menu/panko-salamon.JPEG",
      },
      {
        name: "Panko Shrimp",
        category: "starters-bowls",
        price: "€8.00",
        desc: "green onion & spicy/ouzo sauce",
      },
      {
        name: "Panko Tuna",
        category: "starters-bowls",
        price: "€8.00",
        desc: "green onion & spicy/ouzo sauce",
        image: "/images/menu/panko-tuna.JPEG",
      },
      {
        name: "Tempura Shrimps",
        category: "starters-bowls",
        price: "€8.50",
        desc: "& sweet sherry sauce",
        image: "/images/menu/tempura-shrimps.JPEG",
      },
      {
        name: "Fried Calamari",
        category: "starters-bowls",
        price: "€6.00",
        desc: "& tartare sauce",
        image: "/images/menu/fried-calamari.JPEG",
      },
      {
        name: "Fried Shrimps Panko",
        category: "starters-bowls",
        price: "€9.00",
        desc: "& mango/kiwi/strawberry sauce or classic mayo",
        image: "/images/menu/Fried-Shrimps-Panko.JPEG",
      },
      {
        name: "French Fries",
        category: "starters-bowls",
        price: "€4.00",
        desc: "with ketchup & mayo",
      },
    ],
  },
  {
    id: "soups",
    categoryId: "starters-bowls",
    title: "Soups",
    items: [
      {
        name: "Miso",
        category: "starters-bowls",
        price: "€7.00",
        desc: "doudh, wakame, green onion & tofu cheese",
        image: "/images/menu/miso.JPEG",
      },
      {
        name: "Tom Yum",
        category: "starters-bowls",
        price: "€9.00",
        desc: "doudh, garlic, ginger, shrimps, mushrooms & japan spicy",
        image: "/images/menu/tom-yum.JPEG",
      },
      {
        name: "Mix Seafood",
        category: "starters-bowls",
        price: "€15.00",
        desc: "shrimps, calamari, mussels, cheddar cheese, garlic & ginger",
        image: "/images/menu/mix-seafood.JPEG",
      },
      {
        name: "Coconut",
        category: "starters-bowls",
        price: "€12.00",
        desc: "milk, calamari & crabs",
        image: "/images/menu/coconut-milk.JPEG",
      },

    ],
  },
  {
    id: "salads",
    categoryId: "starters-bowls",
    title: "Salads",
    items: [
      {
        name: "Crab Salad",
        category: "starters-bowls",
        price: "€10.00",
        desc: "shrimps, avocado, cucumber, caviar & spicy/classic mayo",
        image: "/images/menu/crab-salad.JPEG",

      },
      {
        name: "Seftch",
        category: "starters-bowls",
        price: "€12.00",
        desc: "tuna or salmon, red onion, coriander, cucumber, avocado, cherry tomatoes & hot pepper",
        image: "/images/menu/ceviche.JPEG",

      },
      {
        name: "Taco",
        category: "starters-bowls",
        price: "€8.00",
        desc: "octopus, avocado, coriander, cherry tomatoes & balsamic vinegar",
        image: "/images/menu/taco.JPEG",
      },
      {
        name: "Seaweed",
        category: "starters-bowls",
        price: "€8.00",
        desc: "& sesame mix",
        image: "/images/menu/sea-weed.JPEG",
      },
    ],
  },
  {
    id: "noodles",
    categoryId: "starters-bowls",
    title: "Noodles",
    items: [
      {
        name: "Shrimp Noodles",
        category: "starters-bowls",
        price: "€12.00",
        desc: "bell peppers, carrots, white onion, sesame",
        image: "/images/menu/shrimp-noodles.JPEG",
      },
      {
        name: "Vegetables Noodles",
        category: "starters-bowls",
        price: "€8.00",
        desc: "bell peppers, carrots & white onion",
        image: "/images/menu/vegetables-noodles.JPEG",
      },
      {
        name: "Ramen",
        category: "starters-bowls",
        price: "€12.00",
        desc: "shrimps, garlic, ginger, mushrooms and cream",
        image: "/images/menu/ramen.JPEG",
      },
    ],
  },
  {
    id: "poke-bowl",
    categoryId: "starters-bowls",
    title: "Poke Bowl — €15.00",
    items: [
      {
        name: "Poke Bowl",
        category: "starters-bowls",
        price: "€15.00",
        desc: "salmon / tuna / shrimp • choose your 4 sides: pineapple, sweet corn, avocado, edamame, seaweed salad, fried onions, green onion",
        image: "/images/menu/poke-bowl.JPEG",
      },
    ],
  },

  {
    id: "nigiri",
    categoryId: "sushi-classics",
    title: "Nigiri (1 piece) — €1.50",
    items: [
      {
        name: "Salmon", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-salmon.JPEG",
      },
      {
        name: "Tuna", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-tuna.JPEG",
      },
      {
        name: "Shrimp boiled", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-shrimp.JPEG",
      },
      {
        name: "Crab", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-crab.JPEG",
      },
      {
        name: "Calamari & caviar", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-caviar.JPEG",
      },
      {
        name: "Octopus", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-octopus.JPEG",
      },
      {
        name: "Seabass", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-seabass.JPEG",

      },
      {
        name: "Eel teriyaki & sesame", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-eel.JPEG",

      },
      {
        name: "Caviar rice & nori", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/caviar-rice.JPEG",
      },
      {
        name: "Shrimp tempura & teriyaki", category: "sushi-classics", price: "€1.50",
        image: "/images/menu/nigiri-shrim-tamboura.JPEG",
      },
      {
        name: "Mix Plate (6 pieces)",
        category: "sushi-classics",
        price: "€7.00",
      },
    ],
  },
  {
    id: "ura-maki",
    categoryId: "sushi-classics",
    title: "Ura Maki (4 pieces) — €8.00",
    items: [
      {
        name: "Salmon",
        category: "sushi-classics",
        price: "€8.00",
        desc: "rice, nori & sesame mix",
        image: "/images/menu/uramaki-salmon.JPEG",

      },
      {
        name: "Tuna",
        category: "sushi-classics",
        price: "€8.00",
        desc: "rice, nori & sesame mix",
        image: "/images/menu/ura-maki-tuna.JPEG",
      },
      {
        name: "Shrimp Tempura",
        category: "sushi-classics",
        price: "€8.00",
        desc: "rice, nori & sesame mix",
        image: "/images/menu/uramaki-tempura.JPEG",
      },
      {
        name: "California",
        category: "sushi-classics",
        price: "€8.00",
        desc: "crab, rice, nori, avocado, cucumber & sesame mix",
        image: "/images/menu/california.JPEG",
      },
    ],
  },
  {
    id: "sashimi",
    categoryId: "sushi-classics",
    title: "Sashimi (4 pieces) — €12.00",
    items: [
      {
        name: "Salmon", category: "sushi-classics", price: "€12.00",
        image: "/images/menu/sashimi-salmon.JPEG",
      },
      {
        name: "Tuna", category: "sushi-classics", price: "€12.00",
        image: "/images/menu/sashimi-tuna.JPEG",
      },
      {
        name: "Calamari & caviar", category: "sushi-classics", price: "€12.00",
        image: "/images/menu/sashimi-calamari.JPEG",
      },

      {
        name: "Octopus", category: "sushi-classics", price: "€12.00",
        image: "/images/menu/sashimi-octobos.JPEG",
      },
      {
        name: "Seabass", category: "sushi-classics", price: "€12.00",
        image: "/images/menu/sashami-seabass.JPEG",

      },
      {
        name: "Fried Salmon",
        category: "sushi-classics",
        price: "€12.00",
        desc: "with teriyaki sauce or spicy/lemon mayo",
        image: "/images/menu/fried-salmon.JPEG",
      },
      {
        name: "Mix Plate (3 pieces)",
        category: "sushi-classics",
        price: "€30.00",
      },
    ],
  },
  {
    id: "nigiri-special",
    categoryId: "sushi-classics",
    title: "Nigiri Special (1 piece) — €2.50",
    items: [
      {
        name: "Crispy Cheddar Tuna",
        category: "sushi-classics",
        price: "€2.50",
        desc: "crispy rice, tuna, cheddar cheese, caviar & sesame mix",
        image: "/images/menu/nigiri-special-cheddar-tuna.JPEG",
      },
      {
        name: "Crispy Cheddar Salmon",
        category: "sushi-classics",
        price: "€2.50",
        desc: "crispy rice, salmon, cheddar cheese, caviar & sesame mix",
        image: "/images/menu/nigiri-special-cheddar-salmon.JPEG",

      },
      {
        name: "Salmon Tataki",
        category: "sushi-classics",
        price: "€2.50",
        desc: "salmon tataki, black pepper, garlic, yuzu sauce & green onion",
        image: "/images/menu/salmon-tataki.JPEG",
      },
      {
        name: "Crispy Mix",
        category: "sushi-classics",
        price: "€2.50",
        desc: "crispy rice, salmon, shrimp tempura, green onion & sesame sauce",
        image: "/images/menu/crispy-mix.JPEG",
      },
      {
        name: "Tuna Tataki",
        category: "sushi-classics",
        price: "€2.50",
        desc: "tuna tataki, crispy rice, black pepper, garlic, yuzu sauce & green onion",
        image: "/images/menu/tuna-tataki.JPEG",

      },
      {
        name: "Spicy Tuna",
        category: "sushi-classics",
        price: "€2.50",
        desc: "tuna, rice, sriracha sauce & spicy pepper",
        image: "/images/menu/spicy-tuna.JPEG",
      },
      {
        name: "Crispy Shrimp Avocado",
        category: "sushi-classics",
        price: "€2.50",
        desc: "crispy rice, boiled shrimp, avocado & spicy mayo",
        image: "/images/menu/nigiri-special-shrimp-avocado.JPEG",
      },
    ],
  },
  {
    id: "ura-maki-special",
    categoryId: "sushi-classics",
    title: "Ura Maki Special (4 pieces) — €12.00",
    items: [
      {
        name: "Philadelphia",
        category: "sushi-classics",
        price: "€12.00",
        desc: "rice, nori, smoked salmon, raw salmon, avocado, cheese, cucumber, teriyaki sauce & sesame mix",
        image: "/images/menu/Philadelphia.JPEG",
      },
      {
        name: "Rambo",
        category: "sushi-classics",
        price: "€12.00",
        desc: "rice, boiled shrimp, salmon, tuna, avocado, cheese, cucumber & nori",
        image: "/images/menu/ura-maki-special-rambo.jpeg",
      },
      {
        name: "New California",
        category: "sushi-classics",
        price: "€12.00",
        desc: "rice, crab & mayo, avocado, cucumber, caviar & nori",
        image: "/images/menu/ura-maki-special-new-california.jpeg",
      },
      {
        name: "Pink Pincer",
        category: "sushi-classics",
        price: "€12.00",
        desc: "rice, crab & mayo, shrimp tempura, avocado, sesame sauce, nori & sriracha sauce",
        image: "/images/menu/ura-maki-pink-pincer.JPEG",
      },
      {
        name: "Katar Barir",
        category: "sushi-classics",
        price: "€12.00",
        desc: "rice, eel, avocado, cucumber, sesame mix, teriyaki sauce & nori",
        image: "/images/menu/katar-barir.JPEG",
      },
      {
        name: "Pyramids",
        category: "sushi-classics",
        price: "€12.00",
        desc: "crispy rice, tempura shrimp, salmon, eel, avocado, cheese, teriyaki sauce & nori",
        image: "/images/menu/pyramids.JPEG",
      },
      {
        name: "New Philadelphia",
        category: "sushi-classics",
        price: "€12.00",
        desc: "rice, nori, smoked salmon, shrimp tempura, avocado, cheese, teriyaki sauce & sesame mix",
        image: "/images/menu/new-philadelphia.JPEG",
      },
      {
        name: "Crispy Shrimp Tempura",
        category: "sushi-classics",
        price: "€12.00",
        desc: "crispy rice, shrimp tempura, avocado, teriyaki sauce & nori",
        image: "/images/menu/ura-maki-special-tempura.JPEG",
      },
    ],
  },

  {
    id: "hoso-maki",
    categoryId: "rolls-combos",
    title: "Hoso Maki (6 pieces) — €9.00",
    items: [
      {
        name: "Salmon",
        category: "rolls-combos",
        price: "€9.00",
        desc: "rice & nori",
        image: "/images/menu/hoso-maki-salmon.JPEG",

      },
      {
        name: "Tuna",
        category: "rolls-combos",
        price: "€9.00",
        desc: "rice & nori",
        image: "/images/menu/hosomaki-tunaa.JPEG",

      },
      {
        name: "Shrimp",
        category: "rolls-combos",
        price: "€9.00",
        desc: "boiled shrimp, rice & nori",
        image: "/images/menu/hoso-maki-shrimp.JPEG",

      },
      {
        name: "Eel",
        category: "rolls-combos",
        price: "€9.00",
        desc: "rice, nori, teriyaki sauce & sesame mix",
        image: "/images/menu/hoso-maki-eel.JPEG",

      },
      {
        name: "Crab",
        category: "rolls-combos",
        price: "€9.00",
        desc: "rice & nori",
        image: "/images/menu/hoso-maki-crap.JPEG",
      },
      {
        name: "Shrimp Tempura",
        category: "rolls-combos",
        price: "€9.00",
        desc: "rice, nori, teriyaki sauce & sesame mix",
        image: "/images/menu/hosomaki-shrimps-tempura.JPEG",

      },
    ],
  },
  {
    id: "fried-rolls",
    categoryId: "rolls-combos",
    title: "Fried Rolls — €12.00",
    items: [
      {
        name: "Hot Lemon (6 pieces)",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, salmon, tempura shrimp, cheese, green onion & spicy lemon",
        image: "/images/menu/fried-hot-lemon.JPEG",
      },
      {
        name: "Hot Halloween (6 pieces)",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, salmon, crab, shrimp tempura, cheese, caviar, green onion, avocado, spicy mayo & teriyaki sauce",
        image: "/images/menu/fried-hot-halloween.JPEG",
      },
      {
        name: "Hot Panko (4 pieces)",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, shrimp tempura, cheese, caviar, panko, green onion, avocado, mayo & teriyaki sauce",
        image: "/images/menu/fried-hot-panko.JPEG",
      },
      {
        name: "Hot Crazy (4 pieces)",
        category: "rolls-combos",
        price: "€12.00",
        desc: "crispy rice, salmon, crab & spicy mayo",
        image: "/images/menu/fried-hot-crazy.JPEG",
      },
      {
        name: "Hot Shrimp Tempura (4 pieces)",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, shrimp tempura, cheese & teriyaki sauce",
        image: "/images/menu/fried-hot-shrimp-tempura.JPEG",
      },
    ],
  },
  {
    id: "temaki",
    categoryId: "rolls-combos",
    title: "Temaki (1 piece) — €5.00",
    items: [
      {
        name: "Salmon",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori & avocado",
        image: "/images/menu/temaki-salmon.JPEG",

      },
      {
        name: "Tuna",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori & avocado",
        image: "/images/menu/temaki-tuna.JPEG",
      },
      {
        name: "Crab",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori & avocado",
        image: "/images/menu/termaki-crab.JPEG",
      },
      {
        name: "Octopus",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori & avocado",
        image: "/images/menu/temaki-octopus.JPEG",
      },
      {
        name: "Eel",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori, avocado, sesame & teriyaki sauce",
        image: "/images/menu/temaki-eel.JPEG",
      },
      {
        name: "Boiled Shrimp",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori & avocado",
      },
      {
        name: "Shrimp Tempura",
        category: "rolls-combos",
        price: "€5.00",
        desc: "rice, nori, avocado, sesame & teriyaki sauce",
        image: "/images/menu/temaki-shrimp-tempura.JPEG",
      },
    ],
  },
  {
    id: "vegetarian",
    categoryId: "rolls-combos",
    title: "Vegetarian",
    items: [
      {
        name: "Ora Green (4 pieces)",
        category: "rolls-combos",
        price: "€4.00",
        desc: "rice, nori, avocado, cucumber, cheese, sun-dried tomatoes & sesame mix",
        image: "/images/menu/ora-green.JPEG",

      },
      {
        name: "Hoso Cucumber (6 pieces)",
        category: "rolls-combos",
        price: "€3.00",
        desc: "rice, nori & cucumber",
        image: "/images/menu/hoso-cucomber.JPEG",

      },
      {
        name: "Hoso Avocado (6 pieces)",
        category: "rolls-combos",
        price: "€3.00",
        desc: "rice, nori & avocado",
        image: "/images/menu/hoso-avocado.JPEG",
      },
      {
        name: "Oshi Green (3 pieces)",
        category: "rolls-combos",
        price: "€4.00",
        desc: "rice, cucumber, cheese & mushroom",
        image: "/images/menu/osho-grem.JPEG",
      },
      {
        name: "Avocado Nigiri (1 piece)",
        category: "rolls-combos",
        price: "€1.00",
        desc: "rice, nori & avocado",
        image: "/images/menu/avocado-nigiri.JPEG",

      },
    ],
  },
  {
    id: "dynamite",
    categoryId: "rolls-combos",
    title: "Dynamite (4 pieces) — €12.00",
    items: [
      {
        name: "Dynamite Salmon",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, salmon & cheese",
        image: "/images/menu/dinamte-salmon.JPEG",
      },
      {
        name: "Dynamite Mix",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, salmon, boiled shrimp, green onion & mayo",
        image: "/images/menu/dinamite-mix.JPEG",
      },
      {
        name: "Dynamite Shrimp Tempura",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, salmon, shrimp tempura, teriyaki sauce & sesame mix",
        image: "/images/menu/dynamite-tempura.JPEG",
      },
      {
        name: "Wall Dynamite",
        category: "rolls-combos",
        price: "€12.00",
        desc: "rice, nori, salmon, boiled shrimp & cheese",
        image: "/images/menu/dinamte-wall.JPEG",
      },
    ],
  },
  {
    id: "mix-plates",
    categoryId: "rolls-combos",
    title: "Mix Plates (Chef Selection)",
    subtitle: "A mix assortment of nigiri, sashimi, and rolls from Chef selection",
    items: [
      {
        name: "Medium (24 pieces)",
        category: "rolls-combos",
        price: "€40.00",
        desc: "a mix assortment of nigiri, sashimi, and rolls from chef selection",
      },
      {
        name: "Large (50 pieces)",
        category: "rolls-combos",
        price: "€70.00",
        desc: "a mix assortment of nigiri, sashimi, and rolls from chef selection",
      },
    ],
  },

  // ─── PAGE 4: Seafood (Starter, Pasta, Main Course) & Dessert ────────────────
  {
    id: "seafood-starter",
    categoryId: "mains-desserts",
    title: "Seafood — Starter",
    items: [
      {
        name: "Tuna Tartare",
        category: "mains-desserts",
        price: "€12.00",
        desc: "with mango cubes & orange clove",
        image: "/images/menu/tuna-tartare.jpeg",
      },
      {
        name: "Salmon Tartare",
        category: "mains-desserts",
        price: "€14.00",
        desc: "with avocado cubes & mango jam",
        image: "/images/menu/salmon-tartare.jpeg",
      },
      {
        name: "Tuna Balls",
        category: "mains-desserts",
        price: "€10.00",
        desc: "with onion jam",
        image: "/images/menu/tuna-balls.jpeg",
      },
    ],
  },
  {
    id: "pasta",
    categoryId: "mains-desserts",
    title: "Pasta",
    items: [
      {
        name: "Risotto Bluefish",
        category: "mains-desserts",
        price: "€22.00",
        desc: "with shrimps, creamy bisque and creamy cheese",
        image: "/images/menu/risotto-bluefish.jpeg",
      },
      {
        name: "Spaghetti Lobster",
        category: "mains-desserts",
        price: "€26.00",
        desc: "with tomato sauce",
        image: "/images/menu/spaghetti-lobster.jpeg",
      },
      {
        name: "Orange Paccheri",
        category: "mains-desserts",
        price: "€18.00",
        desc: "with pepper cream, burrata & crushed pistachio",
        image: "/images/menu/orange-paccheri.jpeg",
      },
    ],
  },
  {
    id: "main-course",
    categoryId: "mains-desserts",
    title: "Main Course",
    items: [
      {
        name: "Seabass",
        category: "mains-desserts",
        price: "€24.00",
        desc: "with creamy zucchini, creamy orange & crushed pistachio",
        image: "/images/menu/seabass.jpeg",
      },
      {
        name: "Salmon Fillet",
        category: "mains-desserts",
        price: "€26.00",
        desc: "with pink puree",
        image: "/images/menu/salmon-fillet.jpeg",
      },
      {
        name: "Grilled Octopus",
        category: "mains-desserts",
        price: "€22.00",
        desc: "with pea cream & potatoes chips",
        image: "/images/menu/grilled-octopus.jpeg",
      },
    ],
  },
  {
    id: "dessert",
    categoryId: "mains-desserts",
    title: "Dessert",
    items: [
      {
        name: "Mochi (1 piece)",
        category: "mains-desserts",
        price: "€5.00",
        desc: "vanilla, chocolate, mango, lemon, strawberry",
      },
      {
        name: "Sweet Rolls",
        category: "mains-desserts",
        price: "€7.00",
      },
      {
        name: "Tiramisu",
        category: "mains-desserts",
        price: "€7.00",
        desc: "matcha & white chocolate",
        image: "/images/menu/tramsu.JPEG",
      },
      {
        name: "Cheesecake",
        category: "mains-desserts",
        price: "€5.00",
        desc: "yuzu & pistachio",
        image: "/images/menu/cheesecake.JPEG",
      },
    ],
  },

  // ─── PAGE 5: Beverages & Wine ───────────────────────────────────────────────
  {
    id: "soft-drinks",
    categoryId: "beverages-wine",
    title: "Soft Drinks",
    items: [
      { name: "Still Water", category: "beverages-wine", price: "€3.50" },
      { name: "Sparkling Water", category: "beverages-wine", price: "€2.80" },
      { name: "Coca-Cola", category: "beverages-wine", price: "€2.50" },
      { name: "Coca-Cola Zero", category: "beverages-wine", price: "€2.50" },
      { name: "Schweppes", category: "beverages-wine", price: "€2.50" },
      { name: "Sprite", category: "beverages-wine", price: "€2.50" },
      { name: "Fanta", category: "beverages-wine", price: "€2.50" },
      { name: "Fever-Tree", category: "beverages-wine", price: "€3.50" },
      { name: "Red Bull", category: "beverages-wine", price: "€4.00" },
      { name: "Fresh Juice", category: "beverages-wine", price: "€3.50" },
    ],
  },
  {
    id: "coffee",
    categoryId: "beverages-wine",
    title: "Coffee",
    items: [
      { name: "Espresso", category: "beverages-wine", price: "€2.50" },
      { name: "Macchiato", category: "beverages-wine", price: "€3.00" },
      { name: "Cappuccino", category: "beverages-wine", price: "€3.50" },
      { name: "Iced Coffee", category: "beverages-wine", price: "€3.50" },
      { name: "Matcha Latte", category: "beverages-wine", price: "€3.50" },
    ],
  },
  {
    id: "beers",
    categoryId: "beverages-wine",
    title: "Beers — €6.00",
    items: [
      { name: "Heineken", category: "beverages-wine", price: "€6.00" },
      { name: "Stella", category: "beverages-wine", price: "€6.00" },
      { name: "Sakara", category: "beverages-wine", price: "€6.00" },
      { name: "Meister Max", category: "beverages-wine", price: "€6.00" },
      { name: "Sol", category: "beverages-wine", price: "€6.00" },
    ],
  },
  {
    id: "wine",
    categoryId: "beverages-wine",
    title: "Wine (Glass / Bottle)",
    items: [
      {
        name: "Cape Bay",
        category: "beverages-wine",
        price: "€6.00 / €30.00",
        desc: "white / red",
      },
      {
        name: "Château de Grandville",
        category: "beverages-wine",
        price: "€7.00 / €35.00",
        desc: "white / red",
      },
      {
        name: "Château Byblos",
        category: "beverages-wine",
        price: "€8.00 / €40.00",
        desc: "white / red",
      },
      {
        name: "Castello di Trevi",
        category: "beverages-wine",
        price: "€7.00 / €35.00",
        desc: "white / rosé",
      },
    ],
  },
  {
    id: "sparkling-wine",
    categoryId: "beverages-wine",
    title: "Sparkling Wine (Glass / Bottle)",
    items: [
      {
        name: "Aria",
        category: "beverages-wine",
        price: "€9.00 / €45.00",
        desc: "white / rosé",
      },
      {
        name: "Le Baron",
        category: "beverages-wine",
        price: "€9.00 / €45.00",
        desc: "white / rosé",
      },
    ],
  },

  // ─── PAGE 6: International, Cocktails, Mocktails & Shoots ───────────────────
  {
    id: "international-cocktails",
    categoryId: "cocktails-shoots",
    title: "International — €10.00",
    items: [
      {
        name: "Mojito",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "choose your flavour: classic / sake / strawberry",
      },
      {
        name: "Lychee Martini",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "vodka, lemon juice, lychee puree",
      },
      {
        name: "Yuzu Ginger Mule",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "vodka, yuzu juice, ginger beer, ginger slice",
      },
      {
        name: "Thai Highball",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "rum, mashed kiwi, basil leaf, soda",
      },
      {
        name: "Electric Blues",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "vodka, rum, gin, sour mix, pineapple juice, blue curaçao, red bull",
      },
      {
        name: "Spicy Margarita",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "tequila, cointreau, lime juice, hot chili",
      },
      {
        name: "Pornstar Martini",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "vanilla vodka, passion puree, lime juice, simple syrup",
      },
      {
        name: "Lemongrass Colada",
        category: "cocktails-shoots",
        price: "€10.00",
        desc: "white rum, coconut cream, lemongrass, pineapple juice",
      },
    ],
  },
  {
    id: "cocktails",
    categoryId: "cocktails-shoots",
    title: "Cocktails — €12.00",
    items: [
      { name: "Orange Spritz", category: "cocktails-shoots", price: "€12.00" },
      { name: "Red Spritz", category: "cocktails-shoots", price: "€12.00" },
      { name: "Lemon Spritz", category: "cocktails-shoots", price: "€12.00" },
      { name: "Hugo Spritz", category: "cocktails-shoots", price: "€12.00" },
      { name: "Sake Spritz", category: "cocktails-shoots", price: "€12.00" },
      { name: "Bellini", category: "cocktails-shoots", price: "€12.00" },
      { name: "Rossini", category: "cocktails-shoots", price: "€12.00" },
      { name: "Kir Royale", category: "cocktails-shoots", price: "€12.00" },
      { name: "Americano", category: "cocktails-shoots", price: "€12.00" },
      { name: "Negroni", category: "cocktails-shoots", price: "€12.00" },
    ],
  },
  {
    id: "mocktails",
    categoryId: "cocktails-shoots",
    title: "Mocktails — €8.00",
    items: [
      {
        name: "Matcha Coconut Cooler",
        category: "cocktails-shoots",
        price: "€8.00",
        desc: "matcha, coconut cream, vanilla syrup",
      },
      {
        name: "Lychee Mojito",
        category: "cocktails-shoots",
        price: "€8.00",
        desc: "lychee puree, yuzu juice, mint leaf, sugar syrup",
      },
      {
        name: "Banana Berry",
        category: "cocktails-shoots",
        price: "€8.00",
        desc: "orange, pineapple, mango, strawberry, banana, soda",
      },
      {
        name: "Asian Sunset",
        category: "cocktails-shoots",
        price: "€8.00",
        desc: "pineapple, passion fruit, lime, ginger syrup, soda",
      },
      {
        name: "Bluefish Sparkler",
        category: "cocktails-shoots",
        price: "€8.00",
        desc: "orange, lime, peach syrup, sprite",
      },
    ],
  },
  {
    id: "shoots",
    categoryId: "cocktails-shoots",
    title: "Shoots — €7.00",
    items: [
      {
        name: "Yuzu Kamikaze",
        category: "cocktails-shoots",
        price: "€7.00",
        desc: "vodka, yuzu juice, sugar syrup",
      },
      {
        name: "Lychee Kiss",
        category: "cocktails-shoots",
        price: "€7.00",
        desc: "vodka, cranberry juice, lychee puree",
      },
      {
        name: "Green Tea",
        category: "cocktails-shoots",
        price: "€7.00",
        desc: "whisky, sour mix, peach puree",
      },
      {
        name: "Lemon Drop",
        category: "cocktails-shoots",
        price: "€7.00",
        desc: "vodka, lemon juice, sugar syrup",
      },
      {
        name: "Sneaky Pete",
        category: "cocktails-shoots",
        price: "€7.00",
        desc: "whisky, kahlúa, milk",
      },
    ],
  },
];

export const menuItemsData: MenuItem[] = menuSectionsData.flatMap(
  (section) => section.items
);
