// src/Home.js
import React from "react";

function Home({ user }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome {user ? user.firstName : "User"} 🎉</h1>
      <p>This is your home page after login/registration.</p>
    </div>
  );
}

export default Home;
