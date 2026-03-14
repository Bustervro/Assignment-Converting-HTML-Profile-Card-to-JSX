import React from 'react';

/**
 * UserProfile Component
 * Converts standard HTML markup into a reusable JSX React component.
 * * @param {Object} props - Contains user data (name, email).
 */
const UserProfile = ({ name, email }) => {
  
  // Logic to handle button interaction
  const handleEmailAction = () => {
    alert(`Initiating email to: ${email}`);
  };

  return (
    // Requirement: Encapsulate in a single parent element (React Fragment)
    <div className="profile-container" style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '300px' }}>
      {/* Requirement: Use className instead of class */}
      <h1 className="profile-title">User Profile</h1>
      
      <div className="profile-content">
        {/* Requirement: Use JSX expressions for dynamic content */}
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
      </div>

      {/* Requirement: Ensure all elements are properly closed */}
      <button 
        type="button" 
        className="email-button" 
        onClick={handleEmailAction}
      >
        Send Email
      </button>
    </div>
  );
};

// Default props to satisfy normal test cases if no data is provided
UserProfile.defaultProps = {
  name: "Guest User",
  email: "not-provided@example.com"
};

export default UserProfile;
