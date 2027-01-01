import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import API from "../api";
import "./categories.css";

const categories = [
  {
    name: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
  },
  {
    name: "Lunch",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
  },
  {
    name: "Dinner",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500"
  },
  {
    name: "Snacks",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=500"
  },
  {
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
  },
  {
    name: "Beverages",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500"
  }
];

function Categories() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      fetchCategoryRecipes(selectedCategory);
    } else {
      setRecipes([]);
    }
  }, [selectedCategory]);

  const fetchCategoryRecipes = async (category) => {
    try {
      setLoading(true);

      const response = await API.get("/recipes", {
        params: { category }
      });

      const data = response.data;

      setRecipes(
        Array.isArray(data) ? data : data.recipes || []
      );
    } catch (error) {
      console.log("Category recipes loading failed:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    setSearchParams({ category: category.name });
  };

  return (
    <div className="categories-page">
      <Sidebar />

      <main className="categories-main">
        <Header />

        <section className="categories-banner">
          <div className="categories-banner-text">
            <h1>Recipes Categories!</h1>
            <p>Find Recipes By Your Favourite Categories</p>
          </div>

          <div className="categories-banner-message">
            <span>Good Food</span>
            <span>Good Mood</span>
            <span className="banner-heart">♡</span>
          </div>

          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300"
            alt="Healthy food"
          />
        </section>

        <section className="categories-grid">
          {categories.map((category) => (
            <div
              className={`categories-card ${
                selectedCategory === category.name ? "selected" : ""
              }`}
              key={category.name}
              onClick={() => handleCategoryClick(category)}
              style={{ cursor: "pointer" }}
            >
              <img src={category.image} alt={category.name} />

              <div className="categories-card-info">
                <h2>{category.name}</h2>
              </div>
            </div>
          ))}
        </section>

        {selectedCategory && (
          <section className="category-recipes">
            <h2>{selectedCategory} Recipes</h2>

            {loading ? (
              <p>Loading recipes...</p>
            ) : recipes.length === 0 ? (
              <p>No {selectedCategory.toLowerCase()} recipes available.</p>
            ) : (
              <div className="category-recipes-grid">
                {recipes.map((recipe) => (
                  <div
                    className="recipe-card"
                    key={recipe._id}
                    onClick={() => navigate(`/recipes/${recipe._id}`)}
                  >
                    {recipe.recipeImage && (
                      <img
                        src={recipe.recipeImage}
                        alt={recipe.title}
                      />
                    )}

                    <h3>{recipe.title}</h3>
                    <p>
                      {recipe.difficulty} • {recipe.preparationTime} mins prep
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default Categories;