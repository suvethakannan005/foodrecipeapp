import React, { useEffect, useState } from "react";
import API from "../api";
import ProfilePopup from "./popup";
import "./header.css";

function Header({ showFilter = false }) {
  const [profile, setProfile] = useState(() => {
    const saved = sessionStorage.getItem("userProfile");
    return saved ? JSON.parse(saved) : { name: "", photo: "" };
  });

  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        const user = response.data.user || response.data;

        const updatedProfile = {
          name: user.name || "",
          photo: user.profileImage || ""
        };

        setProfile(updatedProfile);
        sessionStorage.setItem("userProfile", JSON.stringify(updatedProfile));
      } catch (error) {
        console.log("Profile loading failed:", error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <>
      <header className="common-header">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {showFilter && (
          <button className="common-filter">Filters</button>
        )}

        <div
          className="common-user"
          onClick={() => setShowProfilePopup(!showProfilePopup)}
        >
          <span>
            {profile.photo ? (
              <img src={profile.photo} alt="Profile" />
            ) : (
              profile.name?.trim().charAt(0).toUpperCase() || "U"
            )}
          </span>

          <strong>{profile.name || "User Name"}</strong>
        </div>
      </header>

      {showProfilePopup && (
        <ProfilePopup onClose={() => setShowProfilePopup(false)} />
      )}
    </>
  );
}

export default Header;