import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import Navbar from "./Navbar";
import axios from "axios";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    user_id: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Call backend login API
      const res = await axios.post("http://127.0.0.1:8000/api/login/", formData);

      // ✅ Backend response is: { message: "...", user_id: "..." }
      const userData = {
        user_id: res.data.user_id,
        message: res.data.message,
      };

      // ✅ Save to localStorage
      localStorage.setItem("user", JSON.stringify(userData));

      // ✅ Call App.js login handler
      onLogin(userData);

      // ✅ Redirect to Profile (or Home, your choice)
      navigate(`/profile/${res.data.user_id}`);
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-container">
        <div className="form-card">
          <h2>Login</h2>
          <p>Enter your credentials to access your account</p>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="user_id"
              placeholder="User ID"
              value={formData.user_id}
              onChange={handleChange}
              required
              autoComplete="username"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
            <button type="submit">Login</button>
          </form>

          <div className="login-text">
            Don’t have an account? <Link to="/">Sign Up</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
