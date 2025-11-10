// app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';
import { Ingredient, RecipeMatch } from './lib/definitions';

// --- Helper Type ---
type GroupedIngredients = {
  [category: string]: Ingredient[];
};

// --- Reusable Recipe Card Component ---
function RecipeCard({ recipe }: { recipe: RecipeMatch }) {

  // Determine the match status badge
  let statusText = 'Perfect Match';
  let statusClass = 'bg-green-100 text-green-800';
  if (recipe.missing_count === 1) {
    statusText = 'Missing 1';
    statusClass = 'bg-yellow-100 text-yellow-800';
  } else if (recipe.missing_count > 1) {
    statusText = `Missing ${recipe.missing_count}`;
    statusClass = 'bg-orange-100 text-orange-800';
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
      <img 
        className="h-48 w-full object-cover" 
        src={recipe.image_url || 'https://via.placeholder.com/300x200/E8F5E9/9E9E9E?text=Juice'} 
        alt={recipe.name} 
      />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{recipe.name}</h3>
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusClass}`}>
            {statusText}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          {recipe.missing_count > 0 
            ? `You have ${recipe.matched_required} of ${recipe.total_required} ingredients.`
            : `You have all ${recipe.total_required} ingredients!`
          }
        </p>
        {/* We will make this a link to the recipe detail page later */}
        <button className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
          View Recipe
        </button>
      </div>
    </div>
  );
}

// --- Main Page Component ---
export default function HomePage() {
  // --- State ---
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);
  const [groupedIngredients, setGroupedIngredients] = useState<GroupedIngredients>({});
  const [recipes, setRecipes] = useState<RecipeMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // --- Data Fetching ---
  useEffect(() => {
    async function fetchIngredients() {
      const { data, error } = await supabase.from('ingredients').select('*');
      if (error) {
        console.error('Error fetching ingredients:', error);
      } else if (data) {
        setAllIngredients(data);
        const groups: GroupedIngredients = {};
        for (const ingredient of data) {
          const category = ingredient.category || 'Other';
          if (!groups[category]) {
            groups[category] = [];
          }
          groups[category].push(ingredient);
        }
        setGroupedIngredients(groups);
      }
    }
    fetchIngredients();
  }, []);

  // --- Interactivity ---
  const handleToggleIngredient = (ingredient: Ingredient) => {
    setSelectedIngredients((prev) => {
      const isSelected = prev.some((item) => item.id === ingredient.id);
      if (isSelected) {
        return prev.filter((item) => item.id !== ingredient.id);
      } else {
        return [...prev, ingredient];
      }
    });
  };

  // --- THIS IS THE NEW FUNCTION ---
  const handleFindRecipes = async () => {
    if (selectedIngredients.length === 0) {
      setRecipes([]);
      setHasSearched(true);
      return;
    }

    setIsLoading(true);
    setHasSearched(true); // We've officially clicked the search button

    // Get just the IDs to send to our function
    const selected_ids = selectedIngredients.map(ing => ing.id);

    // Call the "magic" function we created in Supabase!
    const { data, error } = await supabase.rpc('find_matching_recipes', { selected_ids });

    if (error) {
      console.error('Error finding recipes:', error);
      setRecipes([]);
    } else if (data) {
      setRecipes(data);
    }

    setIsLoading(false);
  };

  // --- UI (THE RENDER) ---
  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="max-w-7xl mx-auto p-4 md:p-8">

        {/* --- Header --- */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">
            JuiceFinder
          </h1>
          <p className="text-lg text-gray-600">
            Select your ingredients. We'll find the recipes.
          </p>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* --- Left Side: Ingredient Picker --- */}
          <div className="md:col-span-8 bg-white p-6 md:p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              What's In Your Kitchen?
            </h2>

            {Object.keys(groupedIngredients).length === 0 ? (
              <p className="text-gray-500">Loading ingredients...</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
                {Object.keys(groupedIngredients).map((categoryName) => (
                  <div key={categoryName}>
                    <h3 className="text-xl font-semibold text-green-700 mb-4 pb-2 border-b-2 border-green-200">
                      {categoryName}
                    </h3>
                    <div className="flex flex-col gap-3">
                      {groupedIngredients[categoryName].map((ingredient) => (
                        <label key={ingredient.id} className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-black">
                          <input
                            type="checkbox"
                            className="h-5 w-5 rounded border-gray-300 text-green-600 focus:ring-green-500"
                            onChange={() => handleToggleIngredient(ingredient)}
                            checked={selectedIngredients.some(item => item.id === ingredient.id)}
                          />
                          <span className="text-lg">{ingredient.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* --- Right Side: Selections & Button --- */}
          <aside className="md:col-span-4">
            <div className="sticky top-8 bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Your Selections</h3>
              <div className="mb-4 min-h-[100px]">
                {selectedIngredients.length === 0 ? (
                  <p className="text-gray-500">Select ingredients to see them here.</p>
                ) : (
                  <ul className="flex flex-wrap gap-2">
                    {selectedIngredients.map((ingredient) => (
                      <li key={ingredient.id} className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                        {ingredient.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <button 
                onClick={handleFindRecipes}
                disabled={isLoading}
                className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all
                          hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                          disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Searching...' : `Find Recipes (${selectedIngredients.length})`}
              </button>
            </div>
          </aside>

        </div>

        {/* --- Results Section --- */}
        {hasSearched && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
              {isLoading ? 'Finding Your Juices...' : 'Your Recipe Results'}
            </h2>

            {isLoading ? (
              <div className="text-center">
                <p className="text-lg text-gray-600">Loading...</p>
                {/* You could add a spinner icon here */}
              </div>
            ) : (
              recipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              ) : (
                <div className="text-center bg-white p-10 rounded-2xl shadow-lg">
                  <p className="text-xl text-gray-600">
                    No matching recipes found.
                  </p>
                  <p className="text-gray-500 mt-2">Try selecting different ingredients!</p>
                </div>
              )
            )}
          </div>
        )}

      </main>
    </div>
  );
}