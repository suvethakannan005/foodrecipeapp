import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import axios from "axios";
import "./dashboard.css";

const categories = [
  { name: "Breakfast", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=150" },
  { name: "Lunch", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150" },
  { name: "Dinner", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=150" },
  { name: "Snacks", image: "data:image/jpeg;base64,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" },
  { name: "Desserts", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=150" },
  { name: "Beverages", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=150" }
];

function Dashboard() {
  const navigate = useNavigate();

  const filtersRef = useRef(null);
  const recipesRef = useRef(null);

  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    maxPreparationTime: "",
    maxCookingTime: "",
    difficulty: "",
    preference: ""
  });

  const [loading, setLoading] = useState(false);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const fetchRecipes = async (selectedFilters = filters, searchText = search) => {
    try {
      setLoading(true);

      const params = {};

      if (searchText) params.search = searchText;
      if (selectedFilters.maxPreparationTime) params.maxPreparationTime = selectedFilters.maxPreparationTime;
      if (selectedFilters.maxCookingTime) params.maxCookingTime = selectedFilters.maxCookingTime;
      if (selectedFilters.difficulty) params.difficulty = selectedFilters.difficulty;
      if (selectedFilters.preference) params.preference = selectedFilters.preference;

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/recipes`,
        { params }
      );

      setRecipes(
        Array.isArray(response.data)
          ? response.data
          : response.data.recipes || []
      );
    } catch (error) {
      console.log("Recipe loading failed:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      setFavoritesLoading(true);

      const response = await API.get("/favorites");
      const data = response.data;

      const favoriteList = Array.isArray(data)
        ? data
        : data.favorites || [];

      setFavorites(favoriteList);
    } catch (error) {
      console.log("Favorites loading failed:", error);
      setFavorites([]);
    } finally {
      setFavoritesLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
    fetchFavorites();
  }, []);

  const handleFilterChange = (event) => {
    setFilters({
      ...filters,
      [event.target.name]: event.target.value
    });
  };

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);
    fetchRecipes(filters, value);
  };

  const handleApplyFilters = () => {
    fetchRecipes(filters, search);
  };

  const handleResetFilters = () => {
    const emptyFilters = {
      maxPreparationTime: "",
      maxCookingTime: "",
      difficulty: "",
      preference: ""
    };

    setFilters(emptyFilters);
    setSearch("");
    fetchRecipes(emptyFilters, "");
  };

  return (
    <div className="home-page">
      <Sidebar />

      <main className="home-content">
        <Header showFilter={true} />

        <section className="home-top-section">
          <div className="hero-section">
            <div className="hero-text">
              <h2>Discover Delicious Recipes!!</h2>
              <p>
                Cook tasty meals, plan your
                <br />
                diet, and enjoy every bite!!
              </p>

              <button onClick={() => scrollToSection(recipesRef)}>
                Explore Recipes →
              </button>
            </div>

            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
              alt="Delicious food"
            />
          </div>

          <div className="favourites-section">
            <h3>Your Favourites</h3>

            {favoritesLoading ? (
              <p>Loading favourites...</p>
            ) : favorites.length === 0 ? (
              <p>You haven't added any favourite recipes yet.</p>
            ) : (
              <div className="favourite-images">
                {favorites.slice(0, 3).map((item) => {
                  const recipe = item.recipe || item;

                  return (
                    <div
                      key={recipe._id}
                      onClick={() => navigate(`/recipes/${recipe._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={recipe.recipeImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150"}
                        alt={recipe.title}
                      />

                      <span>❤️</span>
                      <p>{recipe.title}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="categories-section">
          <h2>Recipe Categories</h2>

          <div className="category-list">
            {categories.map((category) => (
              <div
                className="category-card"
                key={category.name}
                onClick={() => navigate("/categories")}
                style={{ cursor: "pointer" }}
              >
                <h3>{category.name}</h3>
                <img src={category.image} alt={category.name} />
              </div>
            ))}
          </div>
        </section>

        <section
          className="advanced-filters"
          id="advanced-filters"
          ref={filtersRef}
        >
          <strong>Advanced Filters:</strong>

          <select
            name="maxPreparationTime"
            value={filters.maxPreparationTime}
            onChange={handleFilterChange}
          >
            <option value="">Prep Time</option>
            <option value="15">Under 15 mins</option>
            <option value="30">Under 30 mins</option>
            <option value="60">Under 60 mins</option>
          </select>

          <select
            name="difficulty"
            value={filters.difficulty}
            onChange={handleFilterChange}
          >
            <option value="">Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            name="maxCookingTime"
            value={filters.maxCookingTime}
            onChange={handleFilterChange}
          >
            <option value="">Cooking Time</option>
            <option value="15">Under 15 mins</option>
            <option value="30">Under 30 mins</option>
            <option value="60">Under 60 mins</option>
          </select>

          <select
            name="preference"
            value={filters.preference}
            onChange={handleFilterChange}
          >
            <option value="">Preference</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Vegan">Vegan</option>
          </select>

          <button onClick={handleApplyFilters}>
            Apply Filters
          </button>

          <button onClick={handleResetFilters}>
            Reset
          </button>
        </section>

        <section
          className="recipe-list"
          id="recipe-list"
          ref={recipesRef}
        >
          {loading ? (
            <p>Loading recipes...</p>
          ) : recipes.length === 0 ? (
            <p>No recipes found.</p>
          ) : (
            recipes.map((recipe) => (
              <div
                className="recipe-card"
                key={recipe._id}
                onClick={() => navigate(`/recipes/${recipe._id}`)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={recipe.recipeImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"}
                  alt={recipe.title}
                />

                <h3>{recipe.title}</h3>

                <p>
                  {recipe.difficulty} • {recipe.preparationTime} mins prep • {recipe.cookingTime} mins cooking
                </p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;