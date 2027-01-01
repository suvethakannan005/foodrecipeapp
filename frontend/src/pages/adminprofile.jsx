import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/adminsidebar";
import AdminHeader from "../components/admin";
import API from "../api";
import "./adminprofile.css";

function AdminProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        setProfile(response.data.user || response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="admin-page">
      <AdminSidebar />

      <main className="admin-content">
        <AdminHeader title="Admin Profile" />

        <div className="admin-profile-card">
          {loading ? (
            <p>Loading profile...</p>
          ) : profile ? (
            <>
              <div className="admin-profile-avatar">
                {profile.name?.charAt(0).toUpperCase()}
              </div>

              <h2>{profile.name}</h2>
              <p>{profile.email}</p>

              <div className="admin-profile-details">
                <div>
                  <span>Name</span>
                  <strong>{profile.name}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>{profile.email}</strong>
                </div>

                <div>
                  <span>Role</span>
                  <strong>Administrator</strong>
                </div>
              </div>
            </>
          ) : (
            <p>Profile not found.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminProfile;