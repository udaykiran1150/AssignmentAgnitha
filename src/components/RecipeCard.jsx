import React from "react";

export default function RecipeCard({ recipe, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow hover:shadow-lg transition p-3 cursor-pointer"
    >
      <div className="overflow-hidden rounded-lg">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-40 object-cover transform hover:scale-105 transition"
        />
      </div>
      <h2 className="mt-3 text-lg font-semibold">{recipe.strMeal}</h2>
    </div>
  );
}
