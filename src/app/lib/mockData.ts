// app/lib/mockData.ts

export const mockIngredients = [
  { id: 1, name: 'Apple', emoji: '🍎' },
  { id: 2, name: 'Carrot', emoji: '🥕' },
  { id: 3, name: 'Spinach', emoji: '🥬' },
  { id: 4, name: 'Ginger', emoji: '🫚' },
  { id: 5, name: 'Lemon', emoji: '🍋' },
  { id: 6, name: 'Orange', emoji: '🍊' },
  { id: 7, name: 'Beetroot', emoji: '💜' }, // Using an emoji as a placeholder
  { id: 8, name: 'Kale', emoji: '🌿' },
  { id: 9, name: 'Cucumber', emoji: '🥒' },
  { id: 10, name: 'Mint', emoji: '🍃' },
  { id: 11, name: 'Pineapple', emoji: '🍍' },
  { id: 12, name: 'Celery', emoji: '🥢' },
];

export const mockRecipes = [
  {
    id: 101,
    name: 'Classic Green Detox',
    status: 'perfect_match', // perfect_match | missing_1 | missing_2
    matchedIngredients: ['Apple', 'Spinach', 'Lemon', 'Ginger'],
    missingIngredients: [],
    imageUrl: 'https://via.placeholder.com/150/92C950/FFFFFF?Text=Juice',
  },
  {
    id: 102,
    name: 'Sunrise Citrus Kick',
    status: 'missing_1',
    matchedIngredients: ['Orange', 'Carrot'],
    missingIngredients: ['Ginger'],
    imageUrl: 'https://via.placeholder.com/150/FDB813/FFFFFF?Text=Juice',
  },
  {
    id: 103,
    name: 'The Red Powerhouse',
    status: 'missing_2',
    matchedIngredients: ['Beetroot'],
    missingIngredients: ['Apple', 'Carrot'],
    imageUrl: 'https://via.placeholder.com/150/C12869/FFFFFF?Text=Juice',
  },
   {
    id: 104,
    name: 'Cooling Cucumber Mint',
    status: 'perfect_match',
    matchedIngredients: ['Cucumber', 'Mint', 'Lemon'],
    missingIngredients: [],
    imageUrl: 'https://via.placeholder.com/150/A1C45A/FFFFFF?Text=Juice',
  },
];