import React, { useEffect, useState } from "react";
import { Trash2, Plus } from "lucide-react";
import AdminSidebar from "../components/adminsidebar";
import AdminHeader from "../components/admin";
import API from "../api";
import "./admincategories.css";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories");
    setCategories(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

const addCategory = async (e) => {
  e.preventDefault();

  if (!name.trim()) {
    alert("Enter category name");
    return;
  }

  try {
    const response = await API.post("/categories", {
      name: name.trim()
    });

    alert("Category added successfully");
    setName("");
    fetchCategories();
  } catch (error) {
    console.log("Category Error:", error.response?.data || error.message);
    alert(error.response?.data?.message || "Failed to add category");
  }
};

  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await API.delete(`/admin/categories/${id}`);
      fetchCategories();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="admin-page">
      <AdminSidebar />

      <main className="admin-content">
        <AdminHeader title="Manage Categories" />

        <div className="admin-categories-card">
          <h2>All Categories</h2>

          <form onSubmit={addCategory}>
            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button type="submit">
              <Plus size={18} />
              Add Category
            </button>
          </form>

          {loading ? (
            <p>Loading categories...</p>
          ) : (
            <div className="admin-category-list">
              {categories.map(category => (
                <div className="admin-category-item" key={category._id}>
                  <span>{category.name}</span>

                  <button onClick={() => deleteCategory(category._id)}>
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {!loading && categories.length === 0 && (
            <p>No categories found.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminCategories;