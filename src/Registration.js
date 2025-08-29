import React, { useState } from "react";
import "./Registration.css"; 
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";

const Registration = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    user_id: "",   // 🔹 backend expects user_id
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Call backend register API
      await axios.post("http://127.0.0.1:8000/api/register/", formData);

      // ✅ Save user_id in localStorage
      localStorage.setItem("user_id", formData.user_id);

      // ✅ Redirect to home after success
      navigate("/home");
    } catch (err) {
      setError("Registration failed. Try again with a unique User ID & Email.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="registration-container">
        <div className="form-card">
          <h2>User Registration</h2>
          <p>Create your account. It’s free and only takes a minute.</p>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="first_name"
              placeholder="First name"
              value={formData.first_name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="last_name"
              placeholder="Last name"
              value={formData.last_name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Mobile number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="user_id"
              placeholder="Choose a User ID"
              value={formData.user_id}
              onChange={handleChange}
       
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Sign Up</button>
          </form>

          <p className="login-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Registration;
