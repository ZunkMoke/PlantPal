import React, { useState, useEffect } from "react";
import "../css/AccountPage.css";

/**
 * AccountPage Component
 *
 * This component renders a user account management page with:
 * - User profile information display
 * - Statistics about user's gardening activity
 * - Email change functionality
 * - Password change functionality
 * - Account deletion option
 */
export default function AccountPage() {
  // User profile state - contains all user information and statistics
  const [user, setUser] = useState({
    fullName: "Jon Doe",
    username: "johndoe",
    email: "johndoe@example.com",
    memberSince: "July 31, 2025",
    location: "Morgantown, WV",
    prefPlant: "Cacti",
    plantsPlanted: 6,
    gardens: 1,
    streak: 5,
  });

  // Form state for account settings changes
  const [editEmail, setEditEmail] = useState(user.email); // Email being edited
  const [currentPwd, setCurrentPwd] = useState(""); // Current password field
  const [newPwd, setNewPwd] = useState(""); // New password field
  const [confirmPwd, setConfirmPwd] = useState(""); // Password confirmation field
  const [message, setMessage] = useState({ type: "", text: "" }); // Success/error messages
  const [showPasswords, setShowPasswords] = useState(false); // Toggle password visibility
  const [showPlantSelector, setShowPlantSelector] = useState(false); // Toggle plant type selector
  const [selectedPlantType, setSelectedPlantType] = useState(user.prefPlant); // Current plant preference

  // Plant type options for Plant Pal users with unique emojis
  const plantTypes = [
    { name: "Succulents", emoji: "🌵" },
    { name: "Flowers", emoji: "🌸" },
    { name: "Herbs", emoji: "🌿" },
    { name: "Vegetables", emoji: "🥕" },
    { name: "Cacti", emoji: "🌵" },
    { name: "Ferns", emoji: "🌿" },
    { name: "Houseplants", emoji: "🪴" },
    { name: "Tropical Plants", emoji: "🌴" },
  ];

  // Close plant selector when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showPlantSelector && !event.target.closest(".plant-selector")) {
        setShowPlantSelector(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPlantSelector]);

  // Auto-dismiss notifications after 3 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: "", text: "" });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message.text]);

  /**
   * Placeholder function for home navigation
   * TODO: Replace with actual navigation when homepage is ready
   */
  const handleGoHome = () => {
    alert(
      "🏠 Home page coming soon! This will navigate to the homepage when it's ready."
    );
    // TODO: Replace with actual navigation logic, e.g.:
    // navigate('/home') or window.location.href = '/home'
  };

  /**
   * Handles plant type selection
   */
  const handlePlantTypeSelect = (plantType) => {
    setSelectedPlantType(plantType.name);
    setUser({ ...user, prefPlant: plantType.name });
    setShowPlantSelector(false);
    setMessage({
      type: "success",
      text: `Plant preference updated to ${plantType.name}! ${plantType.emoji}`,
    });
  };

  /**
   * Handles saving email changes only
   */
  const handleEmailSave = () => {
    // Validate email format using regex
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editEmail)) {
      setMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    // Update user email
    setUser({ ...user, email: editEmail });

    // Show success message
    setMessage({
      type: "success",
      text: `Email updated successfully. A confirmation email was sent to: ${editEmail}`,
    });
  };

  /**
   * Handles saving password changes only
   */
  const handlePasswordSave = () => {
    // Basic validation for UI purposes
    if (!currentPwd) {
      setMessage({
        type: "error",
        text: "Please enter your current password.",
      });
      return;
    }

    if (!newPwd) {
      setMessage({ type: "error", text: "Please enter a new password." });
      return;
    }

    if (newPwd.length < 8) {
      setMessage({
        type: "error",
        text: "New password must be at least 8 characters.",
      });
      return;
    }

    if (newPwd !== confirmPwd) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }

    // TODO: Replace with actual server authentication
    // Placeholder validation - remove when connecting to server
    setMessage({
      type: "success",
      text: "Password change functionality will be connected to server soon.",
    });

    // Clear password fields
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");
    return;

    // Validate new password length
    if (newPwd.length < 8) {
      setMessage({
        type: "error",
        text: "New password must be at least 8 characters.",
      });
      return;
    }

    // Validate password confirmation matches
    if (newPwd !== confirmPwd) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }

    // Clear password fields
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");

    // Show success message
    setMessage({ type: "success", text: "Password updated successfully!" });
  };

  /**
   * Handles saving changes to user account
   * Validates email format, password requirements, and password confirmation
   * Updates user state and displays appropriate success/error messages
   */
  const handleSave = () => {
    // Validate email format using regex
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editEmail)) {
      setMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    // If trying to change password, validate current password first
    if (newPwd || confirmPwd) {
      if (!currentPwd) {
        setMessage({
          type: "error",
          text: "Please enter your current password to change it.",
        });
        return;
      }

      // In a real app, you'd verify against the server
      // For demo purposes, let's assume current password should be "password123"
      if (currentPwd !== "password123") {
        setMessage({ type: "error", text: "Current password is incorrect." });
        return;
      }
    }

    // Validate new password length (if provided)
    if (newPwd && newPwd.length < 8) {
      setMessage({
        type: "error",
        text: "New password must be at least 8 characters.",
      });
      return;
    }

    // Validate password confirmation matches
    if (newPwd !== confirmPwd) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }

    // Update user email and clear password fields
    setUser({ ...user, email: editEmail });
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");

    // Show success message
    setMessage({
      type: "success",
      text: `Changes saved. A confirmation email was sent to: ${editEmail}`,
    });
  };

  return (
    <>
      <style>
        {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translate(-50%, -60%);
            }
            to {
              opacity: 1;
              transform: translate(-50%, -50%);
            }
          }
        `}
      </style>
      <div className="account-container">
        <div className="account-mainCard">
          {/* Navigation and profile header */}
          <header className="profileHeader">
            <div className="avatar">{user.fullName.substring(0, 1)}</div>
            <div className="nameSection">
              <h1 className="fullName">{user.fullName}</h1>
              <p className="username">@{user.username}</p>
            </div>
            <button
              className="homeButton"
              onClick={handleGoHome}
              onMouseOver={(e) => {
                e.target.style.background = "#22c55e";
                e.target.style.color = "white";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.9)";
                e.target.style.color = "#22c55e";
              }}
            >
              🏠 Home
            </button>
          </header>

          {/* User information and statistics section */}
          <div className="account-info-grid">
            <h2 className="account-info-title">🌱 Profile Information</h2>
            {/* User details */}
            <div className="account-info-row">
              <div className="account-info-item">📧 {user.email}</div>
              <div className="account-info-item">
                📅 Member since {user.memberSince}
              </div>
              <div className="account-info-item">📍 {user.location}</div>
              {/* Interactive plant preference selector */}
              <div className="account-plant-selector plant-selector">
                <div
                  className="account-clickable-info-item"
                  onClick={() => setShowPlantSelector(!showPlantSelector)}
                >
                  {selectedPlantType
                    ? `${
                        plantTypes.find((p) => p.name === selectedPlantType)
                          ?.emoji || "🌿"
                      } Loves ${selectedPlantType}`
                    : "🌱 Choose Your Plant Pal Favorite"}
                </div>
                {/* Dropdown menu */}
                {showPlantSelector && (
                  <div className="account-plant-dropdown">
                    {plantTypes.map((plantType, index) => (
                      <div
                        key={plantType.name}
                        className={`account-plant-option${
                          index === plantTypes.length - 1 ? " last" : ""
                        }`}
                        onClick={() => handlePlantTypeSelect(plantType)}
                      >
                        {plantType.emoji} {plantType.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Statistics cards */}
            <div className="statsContainer">
              <div className="statCard">
                <div className="statNumber">{user.plantsPlanted}</div>
                <div className="statLabel">Plants Planted</div>
              </div>
              <div className="statCard">
                <div className="statNumber">{user.gardens}</div>
                <div className="statLabel">Gardens</div>
              </div>
              <div className="statCard">
                <div className="statNumber">{user.streak}</div>
                <div className="statLabel">Day Streak</div>
              </div>
            </div>
          </div>

          {/* Account settings form */}
          <section className="formSection">
            <h2 className="formTitle">⚙️ Account Settings</h2>

            {/* Email Change Section */}
            <div className="emailChangeSection">
              <h3 className="emailChangeTitle">📧 Change Email</h3>
              <input
                type="email"
                className="input"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
              <button
                type="button"
                className="smallButton"
                onClick={handleEmailSave}
                onMouseOver={(e) =>
                  (e.target.style.transform = "translateY(-2px)")
                }
                onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
              >
                Save Email
              </button>
            </div>

            {/* Password Change Section */}
            <div className="passwordChangeSection">
              <div className="passwordChangeHeader">
                <h3 className="passwordChangeTitle">🔐 Change Password</h3>
                <button
                  type="button"
                  className="toggleButton"
                  onClick={() => setShowPasswords(!showPasswords)}
                  onMouseOver={(e) => (e.target.style.background = "#e5e7eb")}
                  onMouseOut={(e) => (e.target.style.background = "#f3f4f6")}
                >
                  {showPasswords ? "🙈 Hide" : "👁️ Show"}
                </button>
              </div>
              <div className="passwordRow">
                <div>
                  <label className="label">Current Password</label>
                  <input
                    type={showPasswords ? "text" : "password"}
                    placeholder="Enter current password"
                    className="input"
                    value={currentPwd}
                    onChange={(e) => setCurrentPwd(e.target.value)}
                    onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>
                <div>
                  <label className="label">New Password</label>
                  <input
                    type={showPasswords ? "text" : "password"}
                    placeholder="Enter new password"
                    className="input"
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>
                <div>
                  <label className="label">Confirm Password</label>
                  <input
                    type={showPasswords ? "text" : "password"}
                    placeholder="Confirm new password"
                    className="input"
                    value={confirmPwd}
                    onChange={(e) => setConfirmPwd(e.target.value)}
                    onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>
              </div>
              <button
                type="button"
                className="smallButton"
                onClick={handlePasswordSave}
                onMouseOver={(e) =>
                  (e.target.style.transform = "translateY(-2px)")
                }
                onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
              >
                Save Password
              </button>
            </div>
          </section>

          {/* Danger zone */}
          <section className="account-danger-zone">
            <h3 className="account-danger-title">⚠️ Danger Zone</h3>
            <p className="account-danger-text">
              Once you delete your account, there is no going back. Please be
              certain.
            </p>
            <button className="account-danger-button">Delete Account</button>
          </section>
        </div>

        {/* Success/error message display - fixed notification */}
        {message.text && (
          <div className={`account-toast-notification ${message.type}`}>
            {message.text}
          </div>
        )}
      </div>
    </>
  );
}
