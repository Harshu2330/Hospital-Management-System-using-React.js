import React from 'react';
import '../styles/LandingPage.css'; // Assuming shared styles
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any user session data (e.g., from local storage or context)
    localStorage.removeItem('loggedInUser'); // Example: remove a flag
    alert('Logged out successfully.');
    navigate('/login');
  };

  return (
    <div className="landing-page-container">
      <div className="auth-form-container">
        <h2>Dashboard (Dummy Page)</h2>
        <p>Welcome to your dashboard!</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
