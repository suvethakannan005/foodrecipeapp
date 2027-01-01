
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserRound, Mail, Phone, MapPin, X, Pencil, LogOut } from "lucide-react";
import API from "../api";
import "./popup.css";

function ProfilePopup({ onClose }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        const user = response.data.user || response.data;
        setProfile(user);
      } catch (error) {
        console.log("Unable to load profile");
      }
    };

    fetchProfile();

    window.addEventListener("profileUpdated", fetchProfile);

    return () => {
      window.removeEventListener("profileUpdated", fetchProfile);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("userProfile");
    navigate("/login");
  };

  return (
    <>
      <div className="profile-popup-overlay" onClick={onClose}></div>

      <div className="profile-popup-card">
        <button className="profile-popup-close" onClick={onClose}>
          <X size={19} />
        </button>

        {profile ? (
          <>
            <div className="profile-popup-avatar">
              {profile.profileImage ? (
                <img src={profile.profileImage} alt="Profile" />
              ) : (
                <UserRound size={35} />
              )}
            </div>

            <h3>{profile.name || "User Name"}</h3>
            <p className="profile-popup-subtitle">Foodie Hub Member</p>

            <div className="profile-popup-info">
              <p><Mail size={17} /> {profile.email || "Not provided"}</p>
              <p><Phone size={17} /> {profile.phone || "Not provided"}</p>
              <p><MapPin size={17} /> {profile.location || "Not provided"}</p>
            </div>

            <button
              className="profile-popup-edit"
              onClick={() => {
                onClose();
                navigate("/profile");
              }}
            >
              <Pencil size={16} /> View Profile
            </button>

            <button className="profile-popup-logout" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <p className="profile-popup-loading">Loading profile...</p>
        )}
      </div>
    </>
  );
}

export default ProfilePopup;
