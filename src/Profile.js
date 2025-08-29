import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

const API_BASE = "http://127.0.0.1:8000/api";

function Profile({ userId }) {
  const [profile, setProfile] = useState({
    user_id: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    date_of_birth: "",
    bio: "",
    profile_picture: null,
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch profile
  useEffect(() => {
    if (!userId) return;
    axios
      .get(`${API_BASE}/profile/${userId}/`)
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(() => {
        setMessage("Profile not found!");
        setLoading(false);
      });
  }, [userId]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setProfile({ ...profile, [name]: files[0] });
    } else {
      setProfile({ ...profile, [name]: value });
    }
  };

  // Update profile
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();

    // Append all fields
    Object.keys(profile).forEach((key) => {
      if (profile[key] instanceof File) {
        formData.append(key, profile[key]);
      } else {
        formData.append(key, profile[key] || "");
      }
    });

    axios
      .put(`${API_BASE}/profile/${userId}/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => setMessage("Profile updated successfully!"))
      .catch(() => setMessage("Error updating profile."));
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2>My Profile</h2>
        {message && <p className="message">{message}</p>}

        <form onSubmit={handleSubmit} className="profile-form">
          {/* Profile Picture */}
          <div className="profile-picture">
            {profile.profile_picture && !(profile.profile_picture instanceof File) ? (
              <img src={profile.profile_picture} alt="Profile" className="profile-img" />
            ) : profile.profile_picture instanceof File ? (
              <img
                src={URL.createObjectURL(profile.profile_picture)}
                alt="Profile Preview"
                className="profile-img"
              />
            ) : (
              <div className="profile-placeholder">No Image</div>
            )}
            <input type="file" name="profile_picture" onChange={handleChange} className="file-input" />
          </div>

          {/* User ID */}
          <div className="form-group">
            <label>User ID</label>
            <input type="text" name="user_id" value={profile.user_id || ""} readOnly />
          </div>

          {/* First Name */}
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="first_name"
              value={profile.first_name || ""}
              onChange={handleChange}
              placeholder="Enter first name"
            />
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="last_name"
              value={profile.last_name || ""}
              onChange={handleChange}
              placeholder="Enter last name"
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email || ""}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={profile.phone || ""}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          {/* Address */}
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={profile.address || ""}
              onChange={handleChange}
              placeholder="Enter your address"
            />
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="date_of_birth"
              value={profile.date_of_birth || ""}
              onChange={handleChange}
            />
          </div>

          {/* Bio */}
          <div className="form-group">
            <label>Bio</label>
            <textarea
              name="bio"
              value={profile.bio || ""}
              onChange={handleChange}
              placeholder="Tell us about yourself"
            />
          </div>

          <button type="submit" className="update-btn">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
