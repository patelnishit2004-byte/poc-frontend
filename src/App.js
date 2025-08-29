import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar";
import Registration from "./Registration";
import Login from "./Login";
import Home from "./Home";
import Profile from "./Profile";
import Contact from "./Contact";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Load saved user from localStorage on first load
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  // Handle login (from Login.js or Registration.js)
  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <Router>
      {/* Show Navbar only when logged in */}
      {isAuthenticated && (
        <Navbar user={user} setUser={setUser} onLogout={handleLogout} />
      )}

      <Routes>
        {/* Registration & Login */}
        <Route
          path="/"
          element={
            !isAuthenticated ? (
              <Registration onRegister={handleLogin} />
            ) : (
              <Navigate to="/home" />
            )
          }
        />
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              <Login onLogin={handleLogin} />
            ) : (
              <Navigate to="/home" />
            )
          }
        />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={isAuthenticated ? <Home user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/contact"
          element={isAuthenticated ? <Contact /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={
            isAuthenticated && user ? (
              <Profile userId={user.user_id} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Catch-all: redirect */}
        <Route
          path="*"
          element={
            isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
