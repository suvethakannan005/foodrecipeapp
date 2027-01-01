import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./favorites.css";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";

function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await API.get("/favorites");
      console.log("Favorites API Response:", response.data);

      const data = response.data;

      if (Array.isArray(data)) {
        setFavorites(data);
      } else if (Array.isArray(data.favorites)) {
        setFavorites(data.favorites);
      } else {
        setFavorites([]);
      }
    } catch (error) {
      console.log("Favorites loading failed:", error);
      setFavorites([]);
    }
  };

  const removeFavorite = async (recipeId) => {
    try {
      await API.delete(`/favorites/${recipeId}`);
      fetchFavorites();
    } catch (error) {
      console.log("Unable to remove favorite:", error);
    }
  };

  return (
    <div className="favorites-page">
      <Sidebar />

      <main className="favorites-main">
        <Header />

        <section className="favorites-banner">
          <div>
            <h1>My Favourite Recipes!</h1>
            <p>Your saved recipes, all in one place.</p>
          </div>

          <span>♡</span>
        </section>

        <div className="favorites-heading">
          <h2>Favourite Recipes</h2>
          <p>{favorites.length} Saved Recipes</p>
        </div>

        <section className="favorites-grid">
          {favorites.map((item) => {
            const recipe = item.recipe || item;

            return (
              <div className="favorites-card" key={recipe._id}>
                <div className="favorites-image">
                  <img
                    src={
                      recipe.recipeImage ||
                      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"
                    }
                    alt={recipe.title}
                  />

                  <button onClick={() => removeFavorite(recipe._id)}>
                    ♥
                  </button>
                </div>

                <div className="favorites-card-info">
                  <h3>{recipe.title}</h3>
                  <p>{recipe.category}</p>

                  <div>
                    <span>⭐ {recipe.rating || "New"}</span>
                    <span>
                      ⏱ {recipe.preparationTime || recipe.cookingTime} mins
                    </span>
                  </div>

                  <button
                    className="view-recipe"
                    onClick={() => navigate(`/recipes/${recipe._id}`)}
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            );
          })}

          {favorites.length === 0 && (
            <p>No favourite recipes found.</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default Favorites;