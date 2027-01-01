import React, { useEffect, useState } from "react";
import "./recommendation.css";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { Clock, Star } from "lucide-react";

function Recommendation() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await API.get("/recommendations");

        setRecipes(response.data.recipes || []);
      } catch (error) {
        console.log(
          "Recommendation loading failed:",
          error.response?.data || error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  return (
    <div className="recommend-page">
      <Sidebar />

      <main className="recommend-content">
        <Header />

        <section className="recommend-banner">
          <h1>Recommended For You!</h1>
          <p>Discover delicious recipes based on your food preferences.</p>
        </section>

        <h2 className="recommend-title">Popular Recommendations</h2>

        {loading ? (
          <p className="recommend-empty">Loading recommendations...</p>
        ) : recipes.length === 0 ? (
          <p className="recommend-empty">
            No recommendations available. Try updating your food preferences.
          </p>
        ) : (
          <div className="recommend-grid">
            {recipes.map((recipe) => (
              <div className="recommend-card" key={recipe._id}>
                <img
                  src={
                    recipe.recipeImage ||
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"
                  }
                  alt={recipe.title}
                />

                <div className="recommend-card-info">
                  <h3>{recipe.title}</h3>

                  <p>{recipe.category}</p>

                  <div className="recommend-details">
                    <span>
                      <Star size={15} />
                      {recipe.averageRating
                        ? recipe.averageRating.toFixed(1)
                        : "New"}
                    </span>

                    <span>
                      <Clock size={15} />
                      {(recipe.preparationTime || 0) +
                        (recipe.cookingTime || 0)}{" "}
                      mins
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/recipes/${recipe._id}`)}
                  >
                    View Recipe
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Recommendation;