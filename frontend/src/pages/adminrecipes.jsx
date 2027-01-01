import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import AdminSidebar from "../components/adminsidebar";
import AdminHeader from "../components/admin";
import API from "../api";
import "./adminrecipes.css";

function AdminRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecipes = async () => {
    try {
      const response = await API.get("/admin/recipes");
      setRecipes(response.data.recipes || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const deleteRecipe = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      await API.delete(`/admin/recipes/${id}`);
      fetchRecipes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-page">
      <AdminSidebar />

      <main className="admin-content">
        <AdminHeader title="Manage Recipes" />

        <div className="admin-recipes-card">
          <h2>All Recipes</h2>

          {loading ? (
            <p>Loading recipes...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Recipe Name</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recipes.map(recipe => (
                  <tr key={recipe._id}>
                   <td>{recipe.title}</td>   <td>{recipe.category}</td>
                    <td>{recipe.difficulty}</td>
                    <td>
                      <button onClick={() => deleteRecipe(recipe._id)}>
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!loading && recipes.length === 0 && <p>No recipes found.</p>}
        </div>
      </main>
    </div>
  );
}

export default AdminRecipes;