import { NavLink, useNavigate } from "react-router-dom";
import {
  UserRound,
  Search,
  Heart,
  CalendarDays,
  ShoppingBasket,
  Home,
  LayoutGrid,
  LogOut,
  Lightbulb,
  PlusCircle
} from "lucide-react";
import "./sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside className="app-sidebar">
      <div className="app-sidebar-brand">
        <img src="/logo.jpg" alt="Foodie Hub" />
        <h2>FOODIE HUB</h2>
      </div>

      <p className="app-sidebar-tagline">Cook • Explore • Enjoy</p>

      <nav className="app-sidebar-menu">
        <NavLink to="/dashboard">
          <Home size={19} /> Dashboard
        </NavLink>

        <NavLink to="/categories">
          <LayoutGrid size={19} /> Categories
        </NavLink>

        <NavLink to="/add-recipe">
          <PlusCircle size={19} /> Add Recipe
        </NavLink>

        <NavLink to="/search-ingredients">
          <Search size={19} /> Search Ingredients
        </NavLink>

        <NavLink to="/favorites">
          <Heart size={19} /> Favourites
        </NavLink>

        <NavLink to="/meal-plan">
          <CalendarDays size={19} /> Meal Planner
        </NavLink>

        <NavLink to="/shopping-list">
          <ShoppingBasket size={19} /> Shopping List
        </NavLink>

        <NavLink to="/recommendations">
          <Lightbulb size={19} /> Recommendations
        </NavLink>

        <NavLink to="/profile">
          <UserRound size={19} /> Profile
        </NavLink>
      </nav>
       <img
  src="/usersidebarimg.jpg"
  alt="Delicious Food"
  className="app-sidebar-image"
/>
      <div className="app-sidebar-bottom">
        <button onClick={handleLogout}>
          <LogOut size={19} /> Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;