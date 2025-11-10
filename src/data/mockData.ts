// /data/mockData.ts

// --- 1. DEFINE OUR DATA TYPES ---
// This tells TypeScript what our data looks like
export type Ingredient = {
  id: number;
  name: string;
};

export type RecipeIngredient = {
  ingredient_id: number;
  amount: string;
  is_optional: boolean;
};

export type Recipe = {
  id: number;
  name: string;
  directions: string;
  yield_in_oz: number;
  notes?: string; // The '?' means it's optional
  image_url?: string;
  ingredients: RecipeIngredient[];
};

// --- 2. CREATE OUR MOCK DATA ---

// Our list of available ingredients
export const ingredients: Ingredient[] = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Spinach" },
  { id: 3, name: "Carrot" },
  { id: 4, name: "Celery" },
  { id: 5, name: "Ginger" },
  { id: 6, name: "Lemon" },
  { id: 7, name: "Beet" },
  { id: 8, name: "Kale" },
  { id: 9, name: "Cucumber" },
  { id: 10, name: "Orange" },
  { id: 11, name: "Pineapple" },
  { id: 12, name: "Mint" },
];

// Our list of recipes
export const recipes: Recipe[] = [
  {
    id: 101,
    name: "Classic Green Detox",
    directions: "1. Wash all ingredients.\n2. Add to juicer.\n3. Serve immediately.",
    yield_in_oz: 16,
    image_url: "https://via.placeholder.com/300x200.png?text=Green+Detox",
    ingredients: [
      { ingredient_id: 2, amount: "2 cups", is_optional: false }, // Spinach
      { ingredient_id: 9, amount: "1 large", is_optional: false }, // Cucumber
      { ingredient_id: 1, amount: "1 medium", is_optional: false }, // Apple
      { ingredient_id: 6, amount: "1/2", is_optional: false }, // Lemon
      { ingredient_id: 5, amount: "1 inch", is_optional: true }, // Ginger
    ],
  },
  {
    id: 102,
    name: "Sunrise Energizer",
    directions: "1. Peel orange and ginger.\n2. Wash carrots.\n3. Juice and enjoy.",
    yield_in_oz: 12,
    image_url: "https://via.placeholder.com/300x200.png?text=Sunrise+Juice",
    ingredients: [
      { ingredient_id: 3, amount: "4 large", is_optional: false }, // Carrot
      { ingredient_id: 10, amount: "1 large", is_optional: false }, // Orange
      { ingredient_id: 1, amount: "1 small", is_optional: false }, // Apple
      { ingredient_id: 5, amount: "1/2 inch", is_optional: true }, // Ginger
    ],
  },
  {
    id: 103,
    name: "The Red Roar",
    directions: "1. Wash all ingredients.\n2. Juice beets, carrots, and apple.\n3. Squeeze in lemon at the end.",
    yield_in_oz: 14,
    image_url: "https://via.placeholder.com/300x200.png?text=Red+Roar",
    ingredients: [
      { ingredient_id: 7, amount: "1 medium", is_optional: false }, // Beet
      { ingredient_id: 3, amount: "3 medium", is_optional: false }, // Carrot
      { ingredient_id: 1, amount: "1 medium", is_optional: false }, // Apple
      { ingredient_id: 6, amount: "1/2", is_optional: false }, // Lemon
    ],
  },
  {
    id: 104,
    name: "Cool Hydrator",
    directions: "1. Wash all ingredients.\n2. Juice and serve over ice.",
    yield_in_oz: 20,
    image_url: "https://via.placeholder.com/300x200.png?text=Cool+Hydrator",
    ingredients: [
      { ingredient_id: 9, amount: "1 large", is_optional: false }, // Cucumber
      { ingredient_id: 4, amount: "4 stalks", is_optional: false }, // Celery
      { ingredient_id: 11, amount: "1 cup", is_optional: false }, // Pineapple
      { ingredient_id: 12, amount: "4 leaves", is_optional: true }, // Mint
    ],
  },
  {
    id: 105,
    name: "Simple Apple",
    directions: "1. Juice apple.",
    yield_in_oz: 6,
    ingredients: [
      { ingredient_id: 1, amount: "2 medium", is_optional: false }, // Apple
    ],
  },
];