import React from "react";
import { useNavigate } from "react-router-dom";
import { UserRound } from "lucide-react";
import "./admin.css";

function AdminHeader({ title = "Admin Dashboard" }) {
  const navigate = useNavigate();

  return (
    <header className="admin-header">
      <h2>{title}</h2>

      <button
        className="admin-header-profile"
        onClick={() => navigate("/admin/profile")}
      >
        <UserRound size={22} />
        <span>Admin</span>
      </button>
    </header>
  );
}

export default AdminHeader;