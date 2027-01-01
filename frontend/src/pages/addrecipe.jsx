
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";
import "./addrecipe.css";

function AddRecipe() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const [recipe, setRecipe] = useState({
    title: "",
    description: "",
    category: "",
    cuisine: "",
    preference: "Vegetarian",
    preparationTime: "",
    cookingTime: "",
    servings: "",
    difficulty: "Easy",
    ingredients: [{ name: "", quantity: "" }],
    instructions: [""]
  });

  const [recipeImage, setRecipeImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchRecipe();
    }
  }, [id]);

  const fetchRecipe = async () => {
    try {
      setFetching(true);

      const response = await API.get(`/recipes/${id}`);
      const data = response.data.recipe || response.data;

      setRecipe({
        title: data.title || "",
        description: data.description || "",
        category: data.category || "",
        cuisine: data.cuisine || "",
        preference: data.preference || "Vegetarian",
        preparationTime: data.preparationTime || "",
        cookingTime: data.cookingTime || "",
        servings: data.servings || "",
        difficulty: data.difficulty || "Easy",
        ingredients: data.ingredients?.length
          ? data.ingredients.map(item => ({
              name: item.name || "",
              quantity: item.quantity || ""
            }))
          : [{ name: "", quantity: "" }],
        instructions: data.instructions?.length
          ? [...data.instructions]
          : [""]
      });

      setExistingImage(data.recipeImage || "");
    } catch (error) {
      alert(error.response?.data?.message || "Recipe loading failed");
      navigate("/dashboard");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setRecipe({
      ...recipe,
      [e.target.name]: e.target.value
    });
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = [...recipe.ingredients];
    updated[index] = {
      ...updated[index],
      [field]: value
    };

    setRecipe({
      ...recipe,
      ingredients: updated
    });
  };

  const addIngredient = () => {
    setRecipe({
      ...recipe,
      ingredients: [...recipe.ingredients, { name: "", quantity: "" }]
    });
  };

  const removeIngredient = (index) => {
    if (recipe.ingredients.length === 1) return;

    setRecipe({
      ...recipe,
      ingredients: recipe.ingredients.filter((_, i) => i !== index)
    });
  };

  const handleInstructionChange = (index, value) => {
    const updated = [...recipe.instructions];
    updated[index] = value;

    setRecipe({
      ...recipe,
      instructions: updated
    });
  };

  const addInstruction = () => {
    setRecipe({
      ...recipe,
      instructions: [...recipe.instructions, ""]
    });
  };

  const removeInstruction = (index) => {
    if (recipe.instructions.length === 1) return;

    setRecipe({
      ...recipe,
      instructions: recipe.instructions.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      recipe.ingredients.some(
        item => !item.name.trim() || !item.quantity.trim()
      ) ||
      recipe.instructions.some(item => !item.trim())
    ) {
      alert("Please complete all ingredients and instructions.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(recipe).forEach(([key, value]) => {
        if (key === "ingredients" || key === "instructions") {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });

      if (recipeImage) {
        formData.append("recipeImage", recipeImage);
      }

      if (isEditMode) {
        await API.put(`/recipes/${id}`, formData);
        alert("Recipe updated successfully!");
        navigate(`/recipes/${id}`);
      } else {
        await API.post("/recipes", formData);
        alert("Recipe added successfully!");
        navigate("/dashboard");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        (isEditMode ? "Recipe update failed" : "Recipe upload failed")
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="details-loading">Loading recipe...</div>;
  }

  return (
    <div className="addrecipe-page">
      <Sidebar />

      <main className="addrecipe-main">
        <Header />

        <div className="addrecipe-container">
          <h1>{isEditMode ? "Edit Recipe" : "Add New Recipe"}</h1>

          <p>
            {isEditMode
              ? "Update your recipe details!"
              : "Share your delicious recipe with everyone!"}
          </p>

          <form onSubmit={handleSubmit}>
            <label>Recipe Name</label>
            <input
              name="title"
              value={recipe.title}
              onChange={handleChange}
              placeholder="Enter recipe name"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={recipe.description}
              onChange={handleChange}
              placeholder="Describe your recipe"
              required
            />

            <label>Recipe Image</label>

            {existingImage && !recipeImage && (
              <img
                src={existingImage}
                alt="Current recipe"
                className="addrecipe-image-preview"
              />
            )}

            {recipeImage && (
              <img
                src={URL.createObjectURL(recipeImage)}
                alt="New recipe preview"
                className="addrecipe-image-preview"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setRecipeImage(e.target.files[0] || null)}
            />

            <div className="addrecipe-row">
              <div>
                <label>Category</label>
                <select
                  name="category"
                  value={recipe.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option>Breakfast</option>
                  <option>Lunch</option>
                  <option>Dinner</option>
                  <option>Snacks</option>
                  <option>Desserts</option>
                  <option>Beverages</option>
                </select>
              </div>

              <div>
                <label>Cuisine</label>
                <input
                  name="cuisine"
                  value={recipe.cuisine}
                  onChange={handleChange}
                  placeholder="Eg. Indian"
                />
              </div>
            </div>

            <h2>Ingredients</h2>

            {recipe.ingredients.map((item, index) => (
              <div className="addrecipe-dynamic-row" key={index}>
                <input
                  placeholder="Ingredient name"
                  value={item.name}
                  onChange={(e) =>
                    handleIngredientChange(index, "name", e.target.value)
                  }
                  required
                />

                <input
                  placeholder="Quantity"
                  value={item.quantity}
                  onChange={(e) =>
                    handleIngredientChange(index, "quantity", e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => removeIngredient(index)}
                >
                  ×
                </button>
              </div>
            ))}

            <button
              type="button"
              className="addrecipe-add-btn"
              onClick={addIngredient}
            >
              + Add Ingredient
            </button>

            <h2>Instructions</h2>

            {recipe.instructions.map((item, index) => (
              <div className="addrecipe-dynamic-row" key={index}>
                <textarea
                  placeholder={`Step ${index + 1}`}
                  value={item}
                  onChange={(e) =>
                    handleInstructionChange(index, e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => removeInstruction(index)}
                >
                  ×
                </button>
              </div>
            ))}

            <button
              type="button"
              className="addrecipe-add-btn"
              onClick={addInstruction}
            >
              + Add Step
            </button>

            <div className="addrecipe-row">
              <div>
                <label>Preparation Time (minutes)</label>
                <input
                  type="number"
                  name="preparationTime"
                  value={recipe.preparationTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Cooking Time (minutes)</label>
                <input
                  type="number"
                  name="cookingTime"
                  value={recipe.cookingTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="addrecipe-row">
              <div>
                <label>Servings</label>
                <input
                  type="number"
                  name="servings"
                  value={recipe.servings}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Difficulty</label>
                <select
                  name="difficulty"
                  value={recipe.difficulty}
                  onChange={handleChange}
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              <div>
                <label>Food Preference</label>
                <select
                  name="preference"
                  value={recipe.preference}
                  onChange={handleChange}
                >
                  <option>Vegetarian</option>
                  <option>Non-Vegetarian</option>
                  <option>Vegan</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="addrecipe-submit"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : isEditMode
                ? "Update Recipe"
                : "Save Recipe"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddRecipe;
