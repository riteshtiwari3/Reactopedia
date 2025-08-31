import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import useArticleStore from "../store/useArticleStore"; // ✅ import Zustand store
import './Auth.css';

export default function Signup({ onClose, onSwitchToLogin, onSignupSuccess }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const usernameOnly = username || email.split("@")[0];

      // ✅ Set current user in Zustand
      useArticleStore.getState().setCurrentUser(usernameOnly);

      // ✅ Trigger login success in App
      if (onSignupSuccess) onSignupSuccess();

      // ✅ Close modal
      if (onClose) onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-card">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          autoFocus
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="auth-btn">Sign Up</button>
        {error && <p className="auth-error">{error}</p>}
      </form>

      <div className="auth-switch">
        <span>Already have an account? </span>
        <button type="button" className="auth-link" onClick={onSwitchToLogin}>
          Log in
        </button>
      </div>

      <button className="auth-close" onClick={onClose}>✕</button>
    </div>
  );
}
