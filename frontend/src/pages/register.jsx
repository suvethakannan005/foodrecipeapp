import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/register", form);
      setMessage(response.data.message);
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-page">

      <nav className="register-navbar">
        <div className="register-brand">
          <img src="/logo.jpg" alt="Foodie Hub" />
          <h2>FOODIE HUB</h2>
        </div>

        <Link to="/login" className="register-login-btn">
          Login
        </Link>
      </nav>

      <div className="register-main">

        <div className="register-intro">
          <span className="register-label">WELCOME TO FOODIE HUB</span>

          <h1>
            Discover Delicious
            <span> Recipes & Flavours</span>
          </h1>

          <p>
            Your journey to delicious cooking starts here.
            Explore amazing recipes, discover new dishes,
            and make every meal memorable.
          </p>

          <div className="register-features">
            <div>
              <h3>Explore</h3>
              <p>Discover recipes from different cuisines.</p>
            </div>

            <div>
              <h3>Cook</h3>
              <p>Learn and prepare delicious meals.</p>
            </div>

            <div>
              <h3>Enjoy</h3>
              <p>Make every meal a special experience.</p>
            </div>
          </div>

          <h3 className="register-tagline">
            Cook • Explore • Enjoy
          </h3>
        </div>

        <div className="register-container">
          <h2>Create Account</h2>
          <p>Join our food-loving community!</p>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Create Account</button>
          </form>

          {message && <p className="register-message">{message}</p>}

          <div className="register-login">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;