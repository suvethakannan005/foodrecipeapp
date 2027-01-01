import React, { useEffect, useState } from "react";
import { Users, ChefHat, Star, MessageCircle, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import AdminSidebar from "../components/adminsidebar";
import AdminHeader from "../components/admin";
import API from "../api";
import "./admindashboard.css";

function AdminDashboard() {
  const [statistics, setStatistics] = useState({
    totalUsers: 0,
    totalRecipes: 0,
    totalReviews: 0,
    totalComments: 0,
    totalFavorites: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/admin/dashboard");
        setStatistics(response.data.statistics);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const stats = [
    { title: "Total Users", count: statistics.totalUsers, icon: <Users /> },
    { title: "Total Recipes", count: statistics.totalRecipes, icon: <ChefHat /> },
    { title: "Total Reviews", count: statistics.totalReviews, icon: <Star /> },
    { title: "Total Comments", count: statistics.totalComments, icon: <MessageCircle /> },
    { title: "Total Favorites", count: statistics.totalFavorites, icon: <Heart /> }
  ];

  return (
    <div className="admin-page">
      <AdminSidebar />

      <main className="admin-content">
        <AdminHeader />

        <section className="admin-welcome">
          <h1>Welcome, Admin!</h1>
          <p>Manage your Foodie Hub application.</p>
        </section>

        <section className="admin-stats">
          {stats.map(stat => (
            <div className="admin-stat-card" key={stat.title}>
              <span>{stat.icon}</span>
              <h2>{loading ? "..." : stat.count}</h2>
              <p>{stat.title}</p>
            </div>
          ))}
        </section>

        <section className="admin-activity">
          <h2>Quick Management</h2>

          <div className="admin-actions">
            <Link to="/admin/users">Manage Users →</Link>
            <Link to="/admin/recipes">Manage Recipes →</Link>
            <Link to="/reports">View Reports →</Link>
            <Link to="/admin/categories">Manage Categories →</Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;