
import React, { useState } from "react";
import "./Setting.css"; // Importing CSS for styling

export const Setting = () => {
  // Initial user details state
  const [userDetails, setUserDetails] = useState({
    username: "Hitesh Patil",
    email: "Hiteshpatil123@example.com",
  });

  // Password management state
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Handle input for user details (username, email)
  const handleUserInput = (e) => {
    const { name, value } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  // Handle password input changes
  const handlePasswordInput = (e) => {
    const { name, value } = e.target;
    setPasswords({ ...passwords, [name]: value });
  };

  // Update profile functionality (called when profile form is submitted)
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // Here you would normally send the data to the server (for example, using an API)
    console.log("Profile updated:", userDetails);
    alert("Profile updated successfully!");
  };

  // Handle password change functionality
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("New password and confirm password do not match!");
    } else {
      console.log("Password updated successfully!");
      alert("Password updated successfully!");
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    }
  };

  // Logout functionality (called when the logout button is clicked)
  const handleLogout = () => {
    // Here you would handle the logout process (clear tokens, reset state, etc.)
    console.log("User logged out");
    alert("Logged out successfully!");
  };

  return (
    <section className="settings-page">
      <h1 className="settings-title">Settings</h1>

      {/* Profile Section */}
      <div className="settings-section">
        <h2>Profile Settings</h2>
        <form onSubmit={handleProfileUpdate}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={userDetails.username}
              onChange={handleUserInput}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={userDetails.email}
              onChange={handleUserInput}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Update Profile</button>
        </form>
      </div>

      {/* Password Section */}
      <div className="settings-section">
        <h2>Change Password</h2>
        <form onSubmit={handlePasswordChange}>
          <div className="form-group">
            <label htmlFor="currentPassword">Current Password</label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              value={passwords.currentPassword}
              onChange={handlePasswordInput}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordInput}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordInput}
              required
            />
          </div>
          <button type="submit" className="btn btn-secondary">Change Password</button>
        </form>
      </div>

      {/* Logout Section */}
      <div className="settings-section logout-section">
        <h2>Account</h2>
        <button onClick={handleLogout} className="btn btn-danger">Logout</button>
      </div>
    </section>
  );
};
