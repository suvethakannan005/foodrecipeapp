import React, { useEffect, useState } from "react";
import {
  UserRound, Camera, Heart, CalendarDays, ShoppingBasket,
  ChefHat, Lightbulb, Pencil
} from "lucide-react";
import API from "../api";
import "./profile.css";
import Sidebar from "../components/sidebar";
import Header from "../components/header";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    photo: ""
  });

  const [counts, setCounts] = useState({
    favorites: 0,
    planned: 0,
    shopping: 0
  });

  const [photo, setPhoto] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [removePhoto, setRemovePhoto] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProfile();
    fetchCounts();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await API.get("/profile");
      const user = response.data.user || response.data;

      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        location: user.location || "",
        bio: user.bio || "",
        photo: user.profileImage || ""
      });

      setPhoto(user.profileImage || "");
      setPhotoFile(null);
      setRemovePhoto(false);
    } catch (error) {
      setMessage("Unable to load profile details");
    }
  };

  const fetchCounts = async () => {
    try {
      const [favorites, meals, shopping] = await Promise.allSettled([
        API.get("/favorites"),
        API.get("/meal-plans"),
        API.get("/shopping-list")
      ]);

      setCounts({
        favorites: favorites.status === "fulfilled"
          ? (favorites.value.data.favorites || favorites.value.data).length || 0
          : 0,

        planned: meals.status === "fulfilled"
          ? (meals.value.data.mealPlans || meals.value.data).length || 0
          : 0,

        shopping: shopping.status === "fulfilled"
          ? (shopping.value.data.items || shopping.value.data).length || 0
          : 0
      });
    } catch (error) {
      console.log("Unable to load profile statistics");
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhotoFile(file);
      setPhoto(URL.createObjectURL(file));
      setRemovePhoto(false);
    }

    e.target.value = "";
  };

  const handleRemovePhoto = () => {
    setPhoto("");
    setPhotoFile(null);
    setRemovePhoto(true);
  };

  const handleSave = async () => {
    if (!profile.name.trim()) {
      setMessage("Please enter your full name");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", profile.name);
      formData.append("phone", profile.phone);
      formData.append("location", profile.location);
      formData.append("bio", profile.bio);

      if (photoFile) {
        formData.append("profileImage", photoFile);
      }

      if (removePhoto) {
        formData.append("removePhoto", "true");
      }

      const response = await API.put("/profile", formData);
      const user = response.data.user;

      const updatedProfile = {
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        location: user.location || "",
        bio: user.bio || "",
        photo: user.profileImage || ""
      };

      setProfile(updatedProfile);
      setPhoto(user.profileImage || "");
      setPhotoFile(null);
      setRemovePhoto(false);

      const headerProfile = {
        name: user.name || "",
        photo: user.profileImage || ""
      };

      sessionStorage.setItem(
        "userProfile",
        JSON.stringify(headerProfile)
      );

      window.dispatchEvent(
        new Event("profileUpdated")
      );

      setMessage("Profile updated successfully!");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Profile update failed"
      );
    }
  };

  const handleCancel = () => {
    fetchProfile();
    setMessage("Changes discarded");
  };

  return (
    <div className="profile-layout">
      <Sidebar />

      <main className="profile-main">
        <Header />

  
<section className="profile-banner">
  <div className="profile-banner-content">
    <h1>
      <UserRound size={28} />
      My Profile
    </h1>

    <p>
      Manage your personal details, photo & profile information.
    </p>
  </div>
</section>


        <section className="profile-content">
          <div className="profile-avatar-card">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                {photo ? (
                  <img src={photo} alt="Profile" />
                ) : (
                  <UserRound size={65} />
                )}
              </div>

              <label className="profile-camera-btn">
                <Camera size={17} />
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  onChange={handlePhoto}
                />
              </label>
            </div>

            <label className="profile-change-photo">
              Change Photo
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={handlePhoto}
              />
            </label>

            {photo && (
              <button
                type="button"
                className="profile-remove-photo"
                onClick={handleRemovePhoto}
              >
                Remove Photo
              </button>
            )}

            <h2>{profile.name || "User Name"}</h2>
            <p>{profile.email || "user@example.com"}</p>

            <div className="profile-stats">
              <div>
                <Heart size={20} />
                <strong>{counts.favorites}</strong>
                <span>Favourites</span>
              </div>

              <div>
                <CalendarDays size={20} />
                <strong>{counts.planned}</strong>
                <span>Planned</span>
              </div>

              <div>
                <ShoppingBasket size={20} />
                <strong>{counts.shopping}</strong>
                <span>Shop Items</span>
              </div>
            </div>
          </div>

          <div className="profile-details-card">
            <div className="profile-details-heading">
              <Pencil size={21} />
              <h2>Personal Details</h2>
            </div>

            <div className="profile-form-grid">
              <div className="profile-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={profile.name}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  disabled
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 00000 00000"
                  value={profile.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="City, State"
                  value={profile.location}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="profile-field profile-bio">
              <label>Bio</label>

              <textarea
                name="bio"
                rows="4"
                placeholder="Write a short note about what you love cooking..."
                value={profile.bio}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <footer className="profile-bottom">
          <p>
            <Lightbulb size={18} />
            Tip: Your profile details help personalize your Foodie Hub experience.
          </p>

          <div>
            <button
              className="profile-cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              className="profile-save-btn"
              onClick={handleSave}
            >
              Save Changes
            </button>
          </div>
        </footer>

        {message && (
          <div className="profile-toast">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Profile;