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
  const navigate = useNavigate();

  // User profile state - contains all user information and statistics
  const [user, setUser] = useState({
    fullName: "",
    username: "",
    email: "",
    memberSince: "",
    location: "Morgantown, WV",
    prefPlant: "Japanese Maples",
  });

  // Loading state
  const [loading, setLoading] = useState(true);

  // Form state for account settings changes
  const [editEmail, setEditEmail] = useState(""); // Email being edited
  const [currentPwd, setCurrentPwd] = useState(""); // Current password field
  const [newPwd, setNewPwd] = useState(""); // New password field
  const [confirmPwd, setConfirmPwd] = useState(""); // Password confirmation field
  const [message, setMessage] = useState({ type: "", text: "" }); // Success/error messages
  const [showPasswords, setShowPasswords] = useState(false); // Toggle password visibility

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("http://localhost:5175/auth/test", {
          method: "GET",
          credentials: "include", // Include cookies for authentication
        });

        console.log("Auth test response status:", response.status);

        if (!response.ok) {
          // User not authenticated, redirect to login
          console.log("Not authenticated, redirecting to login");
          navigate("/login");
          return;
        }

        const data = await response.json();
        console.log("Auth test data:", data);
        
        if (data.ok && data.user) {
          // Update user state with fetched data
          setUser({
            fullName: data.user.full_name || data.user.username,
            username: data.user.username,
            email: data.user.email || "",
            memberSince: data.user.created_at 
              ? new Date(data.user.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Recently",
            location: data.user.location || "Morgantown, WV",
            prefPlant: data.user.preferred_plant || "Japanese Maples",
          });
          setEditEmail(data.user.email || "");
        } else {
          console.log("No valid user data, redirecting to login");
          navigate("/login");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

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
        console.log("User data:", data.user);
        setUser(data.user); // update state
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);

  const handleEmailChange = async () => {
      const email = editEmail.trim();
      try {
          // Validate email format using regex
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              setMessage({
                  type: "error",
                  text: "Please enter a valid email address.",
              });
              throw new Error("Please enter a valid email address.");
          }

          const response = await fetch("http://localhost:5175/user/email-change", {
              method: "POST",
              credentials: "include",
              headers: {
                  "Content-Type": "application/json",
              },
              body: JSON.stringify({email})
          });

          if (!response.ok) throw new Error("Error changing email address.");

          const data = await response.json();
          console.log("User email changed", data.user);
      }catch (error) {
          console.log("Error changing email:", error);
      }
  }

  const handleAccountDelete = async () => {
      try{
          const response = await fetch("http://localhost:5175/user/delete-user", {
              method: "POST",
              credentials: "include",
          });

          if (!response.ok) throw new Error("Error deleting user");

          const data = await response.json();
          console.log("User deleted:", data.user);
          navigate("/");
      }catch (error) {
          console.log("Error deleting user:", error);
      }
  }

  /**
   * Handles saving password changes
   */
  const handlePasswordSave = async () => {
    const currentPassword = currentPwd.trim();
    const newPassword = newPwd.trim();
    const confirmedPwd = confirmPwd.trim();

    if(newPassword !== confirmedPwd) {
        alert("Passwords don't match");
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
                {/* Begin Fade-in Section */}
                <div>
                    {/* Body Contents */}
                    {loading ? (
                        <div className={styles.loadingContainer}>
                            <p>Loading user information...</p>
                        </div>
                    ) : (
                        <>
                            <div>
                                {/* Main Contents (Excluding Alerts) */}
                                {/* Profile Header */}
                                <div className={styles.accountHeader}>
                            <div id={styles.user_icon}>{user.username.substring(0, 1).toUpperCase()}</div>
                            <div style={{ fontSize: "60px"}}>@{user.username}</div>
                        </div>

                        {/* User Information */}
                        <div className={styles.textContainer}>
                            <div className={styles.textBg}>
                                <div>Profile Information</div>
                            </div>
                            <div className={styles.textBg}>
                                <div>Email: {user.email}</div>
                                <div>Created On: {user.created_at.substring(0,10)}</div>
                            </div>
                        </div>

                        {/* Account Settings Area */}
                        <div className={styles.textContainer}>
                            <div style={{ display: "flex" }}>
                                {/* Settings and Email Change Column */}
                                <div>
                                    <div className={styles.textBg}>
                                        <div>Account Settings</div>
                                    </div>

                                    {/* Email Change Section */}
                                    <div className={styles.textBg}>
                                        <div>Change Email</div>
                                        <div>
                                            <input
                                                type="email"
                                                className={styles.input}
                                                value={editEmail}
                                                placeholder="example@mail.com"
                                                onChange={(e) => setEditEmail(e.target.value)}
                                                onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                            />
                                            <button
                                                type="button"
                                                onClick={handleEmailChange}
                                            >
                                                Save Email
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Password Change Section */}
                                <div className={styles.textBg}>
                                    <div>Change Password</div>

                                    <div>
                                        <label>Current Password</label>
                                        <input
                                            type={showPasswords ? "text" : "password"}
                                            placeholder="Enter current password"
                                            className={styles.input}
                                            value={currentPwd}
                                            onChange={(e) => setCurrentPwd(e.target.value)}
                                            onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                        />
                                    </div>

                                    <div>
                                        <label>New Password</label>
                                        <input
                                            type={showPasswords ? "text" : "password"}
                                            placeholder="Enter new password"
                                            className={styles.input}
                                            value={newPwd}
                                            onChange={(e) => setNewPwd(e.target.value)}
                                            onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                        />
                                    </div>

                                    <div>
                                        <label>Confirm Password</label>
                                        <input
                                            type={showPasswords ? "text" : "password"}
                                            placeholder="Confirm new password"
                                            className={styles.input}
                                            value={confirmPwd}
                                            onChange={(e) => setConfirmPwd(e.target.value)}
                                            onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                        />
                                    </div>

                                    <div>
                                        <button
                                            type="button"
                                            onClick={handlePasswordSave}
                                        >
                                            Save Password
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowPasswords(!showPasswords)}
                                        >
                                            {showPasswords ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Account Deletion Section */}
                        <div className={styles.textContainer}>
                            <div className={styles.textBg}>
                                <div>Danger Zone</div>
                            </div>
                            <div className={styles.textBg}>
                                <div>Account deletion is permanent. Please be certain.</div>
                                <div><button id={styles.evilButton} onClick={handleAccountDelete}>Delete Account</button></div>
                            </div>
                        </div>
                    </div>

                    {/* Success/error message display - fixed notification */}
                    {message.text && (
                        <div className={`account-toast-notification ${message.type}`}>
                            {message.text}
                        </div>
                    )}
                </>
            )}
        </div> {/* End Body Contents */}
      </Layout> {/* End Fade-in Section  */}
    </>
  );
}
