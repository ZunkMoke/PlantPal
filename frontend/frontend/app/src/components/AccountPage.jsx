import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
    username: "johndoe",
    email: "johndoe@example.com",
    created_at: "July 31, 2025",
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
    const fetchUser = async () => {
      try {
        const response = await fetch("http://localhost:5175/user/get-user-info", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // important: sends cookie
        });

        console.log("Raw response:", response);

        if (!response.ok) throw new Error("Error fetching user");

        const data = await response.json(); // await here
        console.log("User data:", data);

        setUser(data.user); // update state
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);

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
      {/* Header Navigation Bar */}
      <HeaderBar />
      <Layout>
        {" "}
        {/* Begin Fade-in Section */}
        <div>
          {" "}
          {/* Body Contents */}
          <div>
            {" "}
            {/* Main Contents (Excluding Alerts) */}
            {/* Profile Header */}
            <table className={styles.accountHeader}>
              <tr>
                <td id={styles.user_icon}>{user.fullName.substring(0, 1)}</td>
                <td>{user.fullName}</td>
                <td style={{ fontSize: "40px" }}>@{user.username}</td>
              </tr>
            </table>
            {/* User Information */}
            <table className={styles.textContainer}>
              <div className={styles.textBg}>
                <tr>
                  <td>Profile Information</td>
                </tr>
              </div>
              <div className={styles.textBg}>
                <tr>
                  <td>{user.email}</td>
                  <td>Member since {user.memberSince}</td>
                </tr>
                <tr>
                  <td>{user.location}</td>
                  <td>Favorite Plant: {user.prefPlant}</td>
                </tr>
              </div>{" "}
              {/* end textBg */}
            </table>{" "}
            {/* end userInfo */}
            {/* Account Settings Area */}
            <table className={styles.textContainer}>
              <div style={{ display: "flex" }}>
                {" "}
                {/* Makes Columns for Settings/Email and Password */}
                <div>
                  {" "}
                  {/* Settings and Email Change Column */}
                  <div className={styles.textBg}>
                    <tr>
                      <td>Account Settings</td>
                    </tr>
                  </div>
                  {/* Email Change Section */}
                  <div className={styles.textBg}>
                    <tr>
                      <td>Change Email</td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="email"
                          className="input"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          onFocus={(e) =>
                            (e.target.style.borderColor = "#22c55e")
                          }
                          onBlur={(e) =>
                            (e.target.style.borderColor = "#e5e7eb")
                          }
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="smallButton"
                          onClick={handleEmailSave}
                          onMouseOver={(e) =>
                            (e.target.style.transform = "translateY(-2px)")
                          }
                          onMouseOut={(e) =>
                            (e.target.style.transform = "translateY(0)")
                          }
                        >
                          Save Email
                        </button>
                      </td>
                    </tr>
                  </div>
                </div>{" "}
                {/* End Settings and Email Change Column */}
                {/* Password Change Section */}
                <div className={styles.textBg}>
                  <tr>
                    <td>Change Password</td>
                  </tr>
                  <tr>
                    <td>Current Password</td>
                    <td>
                      <input
                        type={showPasswords ? "text" : "password"}
                        placeholder="Enter current password"
                        className="input"
                        value={currentPwd}
                        onChange={(e) => setCurrentPwd(e.target.value)}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#22c55e")
                        }
                        onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>New Password</td>
                    <td>
                      <input
                        type={showPasswords ? "text" : "password"}
                        placeholder="Enter new password"
                        className="input"
                        value={newPwd}
                        onChange={(e) => setNewPwd(e.target.value)}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#22c55e")
                        }
                        onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>Confirm Password</td>
                    <td>
                      <input
                        type={showPasswords ? "text" : "password"}
                        placeholder="Confirm new password"
                        className="input"
                        value={confirmPwd}
                        onChange={(e) => setConfirmPwd(e.target.value)}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "#22c55e")
                        }
                        onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <button
                        type="button"
                        className="smallButton"
                        onClick={handlePasswordSave}
                        onMouseOver={(e) =>
                          (e.target.style.transform = "translateY(-2px)")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.transform = "translateY(0)")
                        }
                      >
                        Save Password
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="toggleButton"
                        onClick={() => setShowPasswords(!showPasswords)}
                        onMouseOver={(e) =>
                          (e.target.style.background = "#e5e7eb")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.background = "#f3f4f6")
                        }
                      >
                        {showPasswords ? "Hide" : "Show"}
                      </button>
                    </td>
                  </tr>
                </div>
              </div>
            </table>
            {/* Account Deletion Section */}
            <table className={styles.textContainer}>
              <div className={styles.textBg}>
                <td>Danger Zone</td>
              </div>
              <div className={styles.textBg}>
                <td>Account deletion is permanent. Please be certain.</td>
                <td>
                  <button>Delete Account</button>
                </td>
              </div>
            </table>
          </div>{" "}
          {/* End Main Contents */}
          {/* Success/error message display - fixed notification */}
          {message.text && (
            <div className={`account-toast-notification ${message.type}`}>
              {message.text}
            </div>
          )}
        </div>{" "}
        {/* End Body Contents */}
      </Layout>{" "}
      {/* End Fade-in Section  */}
    </>
  );
}
