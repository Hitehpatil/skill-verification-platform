
import React, { useState } from 'react';
import '../pages/Profile.css'; // Import the CSS file

export const Profile = () => {
  const [userName, setUserName] = useState('Hitesh Patil');
  const [userEmail, setUserEmail] = useState('Hiteshpatil123@example.com');
  const [image, setImage] = useState(null);

  // Handle Image Change (Upload Image)
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // Set the image as a base64 encoded string
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      // Logic to handle logout (e.g., clear user session or redirect to login page)
      alert('You have been logged out');
      // Clear any session data (if needed) and redirect to login page
      localStorage.clear(); // Assuming user data was stored in localStorage
      window.location.href = '/login'; // Redirect to login page
    }
  };

  // Handle Edit Profile
  const handleEditProfile = () => {
    const newUserName = prompt('Enter new username:', userName);
    const newUserEmail = prompt('Enter new email:', userEmail);

    if (newUserName && newUserEmail) {
      setUserName(newUserName);
      setUserEmail(newUserEmail);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>User Profile</h2>
      </div>
      <div className="profile-content">
        <div className="profile-image-container">
          <div className="profile-image">
            <img
              src={image || 'https://via.placeholder.com/150'}
              alt="Profile"
              className="profile-img"
            />
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="image-upload-input"
          />
        </div>
        <div className="profile-details">
          <h3>{userName}</h3>
          <p>{userEmail}</p>
        </div>
        <div className="profile-actions">
          <button
            className="btn btn-primary"
            onClick={handleEditProfile}
          >
            Edit Profile
          </button>
          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
