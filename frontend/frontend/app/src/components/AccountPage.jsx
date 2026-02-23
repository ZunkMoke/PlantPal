import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import styles from "../css/AccountPage.module.css";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";

/**
 * AccountPage Component
 *
 * - User profile information display
 * - Email/password change options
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
    prefPlant: "Potatoes",
  });

  // Form state for account settings changes
  const [editEmail, setEditEmail] = useState(user.email); // Email being edited
  const [currentPwd, setCurrentPwd] = useState(""); // Current password field
  const [newPwd, setNewPwd] = useState(""); // New password field
  const [confirmPwd, setConfirmPwd] = useState(""); // Password confirmation field
  const [message, setMessage] = useState({ type: "", text: "" }); // Success/error messages
  const [showPasswords, setShowPasswords] = useState(false); // Toggle password visibility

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
   * Handles saving email changes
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
   * Handles saving password changes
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
    // Placeholder!!
    setMessage({
      type: "success",
      text: "Password change functionality will be connected to server soon.",
    });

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
   * Updates user state and displays success/error message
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

      // TODO: verify against the server
      // Default/placeholder password to compare to for now
      if (currentPwd !== "password123") {
        setMessage({ type: "error", text: "Current password is incorrect." });
        return;
      }
    }

    // Validate new password length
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

  /**
   * Actual Visible Content of Account Page
   */
  return (
    <>
      <HeaderBar /> {/* Header Navigation Bar */}

      <Layout> {/* Begin Fade-in Section */}

        <div> {/* Body Contents */}

          <div> {/* Main Contents (Excluding Alerts) */}

            {/* Profile Header */}
            <div className={styles.accountHeader}>
              <h1>{user.fullName}</h1>
              <p>@{user.username}</p>
            </div>

            {/* User Information */}
            <div className={styles.userInfo}>
              <h2>Profile Information</h2>
              <table>
                <tr>
                  <td>{user.email}</td>
                  <td>Member since {user.memberSince}</td>
                </tr>
                <tr>
                  <td>{user.location}</td>
                  <td>Favorite Plant: {user.prefPlant}</td>
                </tr>
              </table>
            </div>

            {/* Account Settings Area */}
            <section className="formSection">
              <h2 className="formTitle">Account Settings</h2>

              {/* Email Change Section */}
              <div className="emailChangeSection">
                <h3 className="emailChangeTitle">Change Email</h3>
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
                  <h3 className="passwordChangeTitle">Change Password</h3>
                  <button
                    type="button"
                    className="toggleButton"
                    onClick={() => setShowPasswords(!showPasswords)}
                    onMouseOver={(e) => (e.target.style.background = "#e5e7eb")}
                    onMouseOut={(e) => (e.target.style.background = "#f3f4f6")}
                  >
                    {showPasswords ? "Hide" : "Show"}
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

            {/* Account Deletion Section */}
            <section>
              <h3>Danger Zone</h3>
              <p>Account deletion is permanent. Please be certain.</p>
              <button>Delete Account</button>
            </section>

          </div> {/* End Main Contents */}

          {/* Success/error message display - fixed notification */}
          {message.text && (
            <div className={`account-toast-notification ${message.type}`}>
              {message.text}
            </div>
          )}

        </div> {/* End Body Contents */}

      </Layout> {/* End Fade-in Section  */}
    </>
  );
}
