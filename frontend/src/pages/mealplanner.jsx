import React, { useEffect, useState } from "react";
import "./mealplanner.css";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";
import { CalendarDays } from "lucide-react";
function MealPlanner() {
  const [plans, setPlans] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [mealType, setMealType] = useState("Breakfast");
  const [selectedRecipe, setSelectedRecipe] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [planResponse, recipeResponse] = await Promise.all([
        API.get("/meal-plans"),
        API.get("/recipes")
      ]);

      const planData = planResponse.data.mealPlans || planResponse.data;
      setPlans(Array.isArray(planData) ? planData : []);

      const recipeData =
        recipeResponse.data.recipes ||
        recipeResponse.data.data ||
        recipeResponse.data;

      setRecipes(Array.isArray(recipeData) ? recipeData : []);

    } catch (error) {
      console.log("Meal planner loading failed:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addMeal = async () => {
    if (!selectedDate || !selectedRecipe) {
      alert("Please select date and recipe");
      return;
    }

    const existingPlan = plans.find(plan => {
      const planDate = new Date(plan.date).toISOString().split("T")[0];
      return planDate === selectedDate;
    });

    try {
      if (existingPlan) {
        const updatedMeals = [
          ...existingPlan.meals.map(meal => ({
            mealType: meal.mealType,
            recipe: meal.recipe?._id || meal.recipe
          })),
          {
            mealType,
            recipe: selectedRecipe
          }
        ];

        await API.put(`/meal-plans/${existingPlan._id}`, {
          meals: updatedMeals
        });

      } else {
        await API.post("/meal-plans", {
          date: selectedDate,
          meals: [
            {
              mealType,
              recipe: selectedRecipe
            }
          ]
        });
      }

      setSelectedRecipe("");
      await loadData();
      alert("Meal added successfully");

    } catch (error) {
      alert(error.response?.data?.message || "Unable to add meal");
    }
  };

  const deleteMealPlan = async (id) => {
    if (!window.confirm("Delete this day's meal plan?")) return;

    try {
      await API.delete(`/meal-plans/${id}`);
      await loadData();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete meal plan");
    }
  };

  const getMeal = (plan, type) => {
    return plan.meals
      .filter(meal => meal.mealType === type)
      .map(meal => meal.recipe?.title || "Recipe unavailable")
      .join(", ") || "-";
  };

  return (
    <div className="meal-page">
      <Sidebar />

      <main className="meal-content">
        <Header />
<section className="meal-banner">
  <div>
    <h1>Weekly Meal Planner</h1>
    <p>Plan your meals and enjoy a healthy lifestyle.</p>
  </div>

  <div className="meal-banner-icon">
    <CalendarDays size={105} strokeWidth={1.5} />
  </div>
</section>
        <section className="meal-form">
          <h2>Add Your Meal</h2>

          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
          />

          <select
            value={mealType}
            onChange={e => setMealType(e.target.value)}
          >
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Snacks">Snacks</option>
          </select>

          <select
            value={selectedRecipe}
            onChange={e => setSelectedRecipe(e.target.value)}
          >
            <option value="">Select Recipe</option>

            {recipes.map(recipe => (
              <option key={recipe._id} value={recipe._id}>
                {recipe.title}
              </option>
            ))}
          </select>

          <button onClick={addMeal}>Add Meal</button>
        </section>

        <h2 className="meal-heading">Your Meal Plans</h2>

        {loading ? (
          <p>Loading...</p>
        ) : plans.length === 0 ? (
          <p>No meal plans added yet.</p>
        ) : (
          <section className="meal-table">

            <div className="meal-row meal-table-head">
              <span>Date</span>
              <span>Breakfast</span>
              <span>Lunch</span>
              <span>Dinner</span>
              <span>Snacks</span>
              <span>Action</span>
            </div>

            {plans.map(plan => (
              <div className="meal-row" key={plan._id}>
                <strong>
                  {new Date(plan.date).toLocaleDateString("en-IN")}
                </strong>

                <span>{getMeal(plan, "Breakfast")}</span>
                <span>{getMeal(plan, "Lunch")}</span>
                <span>{getMeal(plan, "Dinner")}</span>
                <span>{getMeal(plan, "Snacks")}</span>

                <button
                  className="meal-delete-button"
                  onClick={() => deleteMealPlan(plan._id)}
                >
                  Delete
                </button>
              </div>
            ))}

          </section>
        )}
      </main>
    </div>
  );
}

export default MealPlanner;