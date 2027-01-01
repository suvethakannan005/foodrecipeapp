import React, { useState } from "react";
import { Search, X, ChefHat, Clock, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";
import "./search.css";

function SearchIngredients() {
  const [ingredient, setIngredient] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const navigate = useNavigate();

  const addIngredient = () => {
    const value = ingredient.trim();

    if (value && !ingredients.some(item => item.toLowerCase() === value.toLowerCase())) {
      setIngredients([...ingredients, value]);
      setIngredient("");
    }
  };

  const removeIngredient = (item) => {
    setIngredients(ingredients.filter(value => value !== item));
  };

  const searchRecipes = async () => {
    if (ingredients.length === 0) {
      alert("Please add at least one ingredient");
      return;
    }

    try {
      setLoading(true);
      setSearched(true);

      const response = await API.get("/recipes", {
        params: { ingredients: ingredients.join(",") }
      });

      const data = response.data;
      setRecipes(Array.isArray(data) ? data : data.recipes || []);
    } catch (error) {
      setRecipes([]);
      alert(error.response?.data?.message || "Unable to search recipes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ingredient-page">
      <Sidebar />

      <main className="ingredient-main">
        <Header />

        <section className="ingredient-banner">
          <div>
            <h1>What's in Your Kitchen?</h1>
            <p>Add your available ingredients and discover recipes you can cook!</p>
          </div>
          

<div className="ingredient-chef-icon">
  <ChefHat size={110} strokeWidth={1.5} />
</div>


        </section>

        <section className="ingredient-search-box">
          <h2>Enter Your Ingredients</h2>
          <p>Add one or more ingredients to find matching recipes.</p>

          <div className="ingredient-input-row">
            <input
              type="text"
              placeholder="Example: Tomato, Onion, Rice..."
              value={ingredient}
              onChange={(e) => setIngredient(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addIngredient();
                }
              }}
            />

            <button onClick={addIngredient}>Add Ingredient</button>
          </div>

          <div className="ingredient-tags">
            {ingredients.map((item) => (
              <span key={item}>
                {item}
                <button onClick={() => removeIngredient(item)}>
                  <X size={15} />
                </button>
              </span>
            ))}
          </div>

          <button
            className="ingredient-search-button"
            onClick={searchRecipes}
            disabled={loading}
          >
            <Search size={18} />
            {loading ? "Searching..." : "Find Recipes"}
          </button>
        </section>

        <section className="ingredient-results">
          <h2>Recipe Results</h2>

          {!searched && (
            <p className="ingredient-empty">
              Your matching recipes will appear here.
            </p>
          )}

          {searched && !loading && recipes.length === 0 && (
            <p className="ingredient-empty">
              No matching recipes found. Try different ingredients.
            </p>
          )}

          <div className="ingredient-recipe-grid">
            {recipes.map((recipe) => (
              <div className="ingredient-recipe-card" key={recipe._id}>
                <img
                  src={recipe.recipeImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"}
                  alt={recipe.title}
                />

                <div>
                  <h3>{recipe.title}</h3>
                  <p><Clock size={15} /> {recipe.cookingTime || recipe.preparationTime || "Time not available"}</p>
                  <p><Star size={15} /> {recipe.rating || "New Recipe"}</p>

                  <button onClick={() => navigate(`/recipes/${recipe._id}`)}>
                    View Recipe
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default SearchIngredients;