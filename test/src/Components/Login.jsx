import React, { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";

export default function Login({ onClose, onLogin, onSwitchToSignup, loginError, onGoogleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await onLogin(email, password);
    if (success) {
      onClose(); // Close only if login was successful
    }
  };

const handleGoogleLogin = async () => {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    console.log("Google login successful:", user.displayName);

    // ✅ Clear login error after successful login
    if (loginError) {
      // If it's controlled from App.jsx, reset via callback or state reset
      setTimeout(() => {
        if (typeof loginError === "function") {
          loginError(null);
        }
      }, 100);
    }

    // Notify parent component
    if (onGoogleLogin) onGoogleLogin(user); // Pass user to App
  } catch (error) {
    console.error("Google login error:", error.message);
  }
};



  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="auth-btn">Login</button>
        {loginError && <div className="auth-error">{loginError}</div>}
      </form>

      <div className="or-separator"><span>OR</span></div>

      <div className="google-login">
        <button className="google-btn" onClick={handleGoogleLogin}>
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
            className="google-icon"
          />
          <span>Continue with Google</span>
        </button>
      </div>

      <div className="auth-switch">
        <span>Don't have an account? </span>
        <button type="button" className="auth-link" onClick={onSwitchToSignup}>
          Sign up
        </button>
      </div>

      <button className="auth-close" onClick={onClose}>✕</button>
    </div>
  );
}
