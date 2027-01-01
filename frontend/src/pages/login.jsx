import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import API from "../api";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setError("");
        setMessage("");

        const response = await API.post("/auth/google", {
          accessToken: tokenResponse.access_token,
        });

        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
      } catch (err) {
        setError(err.response?.data?.message || "Google login failed");
      }
    },
    onError: () => setError("Google login failed. Try again."),
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const endpoint =
        role === "admin" ? "/auth/admin-login" : "/auth/login";

      const response = await API.post(endpoint, {
        email,
        password,
      });

      const token = response.data.token;

      if (token) {
        localStorage.setItem("token", token);

        if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError("Login successful, but token not received.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email first.");
      return;
    }

    try {
      const response = await API.post("/auth/forgotpassword", {
        email: email.trim(),
      });

      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reset link.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-logo-section">
          <img
            src="/logo.jpg"
            alt="Foodie Hub Logo"
            className="login-logo"
          />
        </div>

        <div className="login-form-section">
          <div className="login-heading">
            <h2>LET’S COOKING EXPLORE!!</h2>
            <p>Your Kitchen Awaits!</p>
          </div>

          <form onSubmit={handleLogin}>
            <select
              className="login-role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="user">Login as User</option>
              <option value="admin">Login as Admin</option>
            </select>

            <input
              type="text"
              placeholder="Email or User Name"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="forgot-password">
              <button type="button" onClick={handleForgotPassword}>
                Forgot your Password?
              </button>
            </div>

            {error && <p className="login-error">{error}</p>}
            {message && <p className="login-success">{message}</p>}

            <button type="submit" className="signin-button" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {role === "user" && (
            <button
              type="button"
              className="google-button"
              onClick={() => googleLogin()}
            >
              Continue as Google
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;