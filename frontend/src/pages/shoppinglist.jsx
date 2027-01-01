import React, { useEffect, useState } from "react";
import "./shoppinglist.css";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";
import { ShoppingBasket } from "lucide-react";
function ShoppingList() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [loading, setLoading] = useState(true);

  const loadItems = async () => {
    try {
      const response = await API.get("/shopping-list");
      setItems(response.data.items || []);
    } catch (error) {
      console.log("Shopping list loading failed:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const addItem = async () => {
    if (!name.trim()) {
      alert("Please enter ingredient name");
      return;
    }

    try {
      await API.post("/shopping-list", {
        items: [
          {
            name: name.trim(),
            quantity: quantity.trim(),
            purchased: false
          }
        ]
      });

      setName("");
      setQuantity("");
      await loadItems();

    } catch (error) {
      alert(error.response?.data?.message || "Unable to add item");
    }
  };

  const toggleItem = async (id, purchased) => {
    try {
      await API.put(`/shopping-list/${id}`, {
        purchased: !purchased
      });

      await loadItems();

    } catch (error) {
      alert(error.response?.data?.message || "Unable to update item");
    }
  };

  const deleteItem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await API.delete(`/shopping-list/${id}`);
      await loadItems();

    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete item");
    }
  };

  return (
    <div className="shopping-page">
      <Sidebar />

      <main className="shopping-content">
        <Header />

       <section className="shopping-banner">
  <div>
    <h1>My Shopping List</h1>
    <p>Manage your ingredients and shopping needs.</p>
  </div>

  <div className="shopping-banner-icon">
    <ShoppingBasket size={105} strokeWidth={1.5} />
  </div>
</section>

        <section className="shopping-add">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter ingredient name"
          />

          <input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Quantity"
          />

          <button onClick={addItem}>+ Add Item</button>
        </section>

        <section className="shopping-list-box">
          <h2>Shopping Items ({items.length})</h2>

          {loading ? (
            <p>Loading shopping items...</p>
          ) : items.length === 0 ? (
            <p>No shopping items available.</p>
          ) : (
            items.map(item => (
              <div className="shopping-item" key={item._id}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.purchased}
                    onChange={() =>
                      toggleItem(item._id, item.purchased)
                    }
                  />

                  <span className={item.purchased ? "completed" : ""}>
                    {item.name}
                  </span>
                </label>

                <span>{item.quantity || "-"}</span>

                <button onClick={() => deleteItem(item._id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default ShoppingList;