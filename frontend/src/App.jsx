import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/register";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Categories from "./pages/categories";
import SearchIngredients from "./pages/search";
import Favorites from "./pages/favorites";
import RecipeDetails from "./pages/recipedetails";
import AddRecipe from "./pages/addrecipe";
import Recommendation from "./pages/recommendation";
import ShoppingList from "./pages/shoppinglist";
import MealPlanner from "./pages/mealplanner";
import AdminDashboard from "./pages/admindashboard";
import ReportsAnalytics from "./pages/reportanalytics";
import AdminUsers from "./pages/adminuser";
import AdminRecipes from "./pages/adminrecipes";
import AdminProfile from "./pages/adminprofile";
import AdminCategories from "./pages/admincategories";
import Profile from "./pages/profile";
import ResetPassword from "./pages/resetpassword";

function getUserRole() {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return null;
    }

    return payload.role;
  } catch {
    localStorage.removeItem("token");
    return null;
  }
}

function ProtectedRoute({ role, children }) {
  const userRole = getUserRole();

  if (!userRole) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== role) {
    return (
      <Navigate
        to={userRole === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
     <Route path="/" element={<Navigate to="/register" replace />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/dashboard" element={
          <ProtectedRoute role="user"><Dashboard /></ProtectedRoute>
        } />

        <Route path="/categories" element={
          <ProtectedRoute role="user"><Categories /></ProtectedRoute>
        } />

        <Route path="/search-ingredients" element={
          <ProtectedRoute role="user"><SearchIngredients /></ProtectedRoute>
        } />

        <Route path="/favorites" element={
          <ProtectedRoute role="user"><Favorites /></ProtectedRoute>
        } />

        <Route path="/recipes/:id" element={
          <ProtectedRoute role="user"><RecipeDetails /></ProtectedRoute>
        } />

        <Route path="/add-recipe" element={
          <ProtectedRoute role="user"><AddRecipe /></ProtectedRoute>
        } />

        <Route path="/add-recipe/:id" element={
          <ProtectedRoute role="user"><AddRecipe /></ProtectedRoute>
        } />

        <Route path="/recommendations" element={
          <ProtectedRoute role="user"><Recommendation /></ProtectedRoute>
        } />

        <Route path="/shopping-list" element={
          <ProtectedRoute role="user"><ShoppingList /></ProtectedRoute>
        } />

        <Route path="/meal-plan" element={
          <ProtectedRoute role="user"><MealPlanner /></ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute role="user"><Profile /></ProtectedRoute>
        } />

        <Route path="/admin" element={
          <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
        } />

        <Route path="/admin/users" element={
          <ProtectedRoute role="admin"><AdminUsers /></ProtectedRoute>
        } />

        <Route path="/admin/recipes" element={
          <ProtectedRoute role="admin"><AdminRecipes /></ProtectedRoute>
        } />

        <Route path="/admin/categories" element={
          <ProtectedRoute role="admin"><AdminCategories /></ProtectedRoute>
        } />

        <Route path="/admin/reports" element={
          <ProtectedRoute role="admin"><ReportsAnalytics /></ProtectedRoute>
        } />

        <Route path="/admin/profile" element={
          <ProtectedRoute role="admin"><AdminProfile /></ProtectedRoute>
        } />

      <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;