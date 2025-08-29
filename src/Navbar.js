import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  // ✅ Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">YourLogo</div>

      {/* Hamburger icon */}
      <div
        className="hamburger"
        onClick={() => setShowMenu(!showMenu)}
      >
        ☰
      </div>

      {/* Dropdown Menu */}
      {showMenu && (
        <div className="dropdown" ref={menuRef}>
          <Link to="/home" onClick={() => setShowMenu(false)}>Home</Link>
          <Link to="/contact" onClick={() => setShowMenu(false)}>Contact Us</Link>
          {user && (
            <>
              <Link to="/profile" onClick={() => setShowMenu(false)}>
                Profile
              </Link>
              <button
                onClick={() => {
                  setShowMenu(false);
                  onLogout();
                }}
                className="logout-btn"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
