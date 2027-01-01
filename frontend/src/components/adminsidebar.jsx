import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ChefHat,
  Tags,
  BarChart3,
  LogOut
} from "lucide-react";
import "./adminsidebar.css";

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <img src="/logo.jpg" alt="Foodie Hub" />
        <h2>FOODIE HUB</h2>
      </div>

      <p className="admin-tagline">Admin Control Panel</p>

      <nav className="admin-sidebar-menu">
        <NavLink to="/admin" end>
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/users">
          <Users size={19} />
          Manage Users
        </NavLink>

        <NavLink to="/admin/recipes">
          <ChefHat size={19} />
          Manage Recipes
        </NavLink>

        <NavLink to="/admin/categories">
          <Tags size={19} />
          Categories
        </NavLink>

      <NavLink to="/admin/reports">
  <BarChart3 size={19} />
  Reports & Analytics
</NavLink>
      </nav>
<img
  src="/usersidebarimg.jpg"
  alt="Delicious Food"
  className="admin-sidebar-image"
/>
      <div className="admin-sidebar-bottom">
        <button onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;