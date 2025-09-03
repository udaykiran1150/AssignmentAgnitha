import React, { useState } from "react";
import RecipeCard from "./components/RecipeCard";
import RecipeModal from "./components/RecipeModal";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const fetchRecipes = async () => {
    if (!ingredient.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col">
      <header className="bg-gray-100 text-gray-800 p-4 shadow">
        <h1 className="text-2xl font-bold text-center">Recipe Ideas</h1>
        <p className="text-center text-sm opacity-90">
          Search recipes by ingredient using TheMealDB API + Gemini AI
        </p>
      </header>

      <main className="flex-1 container mx-auto p-4">
        <div className="flex justify-center gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter ingredient (e.g., chicken)"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") fetchRecipes();
            }}
            className="border border-gray-300 rounded-lg p-2 w-2/3 md:w-1/2 bg-white"
          />
          <button
            onClick={fetchRecipes}
            className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg hover:bg-yellow-500"
          >
            Search
          </button>
        </div>

        {loading && <div className="text-center">Loading...</div>}
        {error && <div className="text-center text-red-600">Error: {error}</div>}

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {recipes.length === 0 && !loading && (
            <p className="col-span-full text-center text-gray-600">
              No recipes found. Try another ingredient.
            </p>
          )}
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              onClick={() => setSelectedRecipe(recipe)}
            />
          ))}
        </div>
      </main>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      <footer className="bg-gray-100 text-xs p-3 text-center text-gray-700">
        Built with React + Tailwind + Gemini • Data from TheMealDB
      </footer>
    </div>
  );
}

export default App;
