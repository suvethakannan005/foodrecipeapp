import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/adminsidebar";
import AdminHeader from "../components/admin";
import API from "../api";
import "./reportanalytics.css";

function ReportsAnalytics() {
  const [statistics, setStatistics] = useState({
    totalUsers: 0,
    totalRecipes: 0,
    totalReviews: 0,
    totalFavorites: 0
  });

  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const [dashboardResponse, recipesResponse] = await Promise.all([
          API.get("/admin/dashboard"),
          API.get("/admin/recipes")
        ]);

        setStatistics(dashboardResponse.data.statistics);

        const recipes = recipesResponse.data.recipes || [];
        const categoryCounts = {};

        recipes.forEach(recipe => {
          const category = recipe.category || "Other";
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });

        const total = recipes.length;

        const data = Object.entries(categoryCounts).map(([name, count]) => ({
          name,
          count,
          percentage: total ? Math.round((count / total) * 100) : 0
        }));

        setCategoryData(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const stats = [
    { title: "Total Users", count: statistics.totalUsers },
    { title: "Total Recipes", count: statistics.totalRecipes },
    { title: "Total Reviews", count: statistics.totalReviews },
    { title: "Total Favorites", count: statistics.totalFavorites }
  ];

  return (
    <div className="admin-page">
      <AdminSidebar />

      <main className="admin-content">
        <AdminHeader title="Reports & Analytics" />

        <section className="reports-banner">
          <h1>Application Reports</h1>
          <p>Overview of Foodie Hub application activities.</p>
        </section>

        <section className="reports-stats">
          {stats.map(stat => (
            <div key={stat.title}>
              <h2>{loading ? "..." : stat.count}</h2>
              <p>{stat.title}</p>
            </div>
          ))}
        </section>

        <section className="reports-analysis">
          <h2>Recipe Category Analysis</h2>

          {loading ? (
            <p>Loading category data...</p>
          ) : categoryData.length === 0 ? (
            <p>No category data available.</p>
          ) : (
            categoryData.map(category => (
              <div className="report-bar" key={category.name}>
                <div className="report-label">
                  <span>{category.name}</span>
                  <strong>{category.percentage}%</strong>
                </div>

                <div className="report-track">
                  <div style={{ width: `${category.percentage}%` }}></div>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="reports-summary">
          <h2>Summary</h2>
          <p>
            Foodie Hub provides recipe management, meal planning,
            shopping list management and user interaction features.
            This section displays live application statistics and
            recipe category activity.
          </p>
        </section>
      </main>
    </div>
  );
}

export default ReportsAnalytics;