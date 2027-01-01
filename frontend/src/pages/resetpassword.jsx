import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import "./resetpassword.css";
function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const response = await API.post(`/auth/resetpassword/${token}`, {
        password
      });

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || "Password reset failed");
    }
  };

  return (
   <div className="reset-page">
      <div className="reset-container">
        <div className="login-form-section">
          <div className="login-heading">
            <h2>RESET PASSWORD</h2>
            <p>Enter your new password</p>
          </div>

          <form onSubmit={handleReset}>
            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {error && <p className="login-error">{error}</p>}
            {message && <p className="login-success">{message}</p>}

            <button type="submit" className="signin-button">
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;