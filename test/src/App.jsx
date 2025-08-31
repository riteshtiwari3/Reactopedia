import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import Header from "./Components/Header";
import Layout from "./Components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import ArticleSection from "./pages/Articles.jsx";
import Docs from "./pages/Docs";
import PostArticle from "./pages/Posts";

import useArticleStore from "./store/useArticleStore";
import { auth } from "./firebase";
import "./App.css";

function App() {
  const [showAuth, setShowAuth] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const username = user.email.split("@")[0];
        setIsLoggedIn(true);
        useArticleStore.getState().setCurrentUser(username);
      } else {
        setIsLoggedIn(false);
        useArticleStore.getState().setCurrentUser(null);
      }
    });
    return () => unsubscribe();
  }, []);
  const handleSwitchToSignup = () => {
    setShowAuth("signup");
  };

  const handleSwitchToLogin = () => {
    setShowAuth("login");
  };

  const handleLogin = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const username = userCredential.user.email.split("@")[0];
      useArticleStore.getState().setCurrentUser(username);
      setIsLoggedIn(true);
      setShowAuth(null); // ✅ Close on success
      setLoginError(null);
      return true;
    } catch (error) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setLoginError("Invalid email or password");
      } else if (error.code === "auth/too-many-requests") {
        setLoginError("Too many failed attempts. Try again later.");
      } else {
        setLoginError("Login failed. Please try again.");
      }
      console.error("Firebase login error:", error.code, error.message);
      return false;
    }
  };

  const handleGoogleLogin = async (user) => {
    const username = user.email.split("@")[0];
    useArticleStore.getState().setCurrentUser(username);
    setIsLoggedIn(true);
    setShowAuth(null);
    setLoginError(null); //  This clears old error message
  };

  const handleSignup = () => {
    setIsLoggedIn(true);
    setShowAuth(null);
    setLoginError(null);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      setShowAuth(null);
      useArticleStore.getState().setCurrentUser(null);
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  return (
    <Router>
      <Header
        onShowAuth={setShowAuth}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                showAuth={showAuth}
                setShowAuth={setShowAuth}
                onLogin={handleLogin}
                onSignup={handleSignup}
                loginError={loginError}
                handleSwitchToSignup={handleSwitchToSignup}
                handleSwitchToLogin={handleSwitchToLogin}
                onGoogleLogin={handleGoogleLogin}
              />
            }
          />
          <Route
            path="/docs"
            element={
              isLoggedIn ? (
                <Docs />
              ) : (
                <Home
                  showAuth={showAuth ?? "login"}
                  setShowAuth={setShowAuth}
                  onLogin={handleLogin}
                  onSignup={handleSignup}
                  handleSwitchToSignup={handleSwitchToSignup}
                  handleSwitchToLogin={handleSwitchToLogin}
                  onGoogleLogin={handleGoogleLogin}
                  loginError={loginError}
                />
              )
            }
          />
          <Route
            path="/articles"
            element={
              isLoggedIn ? (
                <ArticleSection />
              ) : (
                <Home
                  showAuth={showAuth ?? "login"}
                  setShowAuth={setShowAuth}
                  onLogin={handleLogin}
                  onSignup={handleSignup}
                  handleSwitchToSignup={handleSwitchToSignup}
                  handleSwitchToLogin={handleSwitchToLogin}
                  onGoogleLogin={handleGoogleLogin}
                  loginError={loginError}
                />
              )
            }
          />
          <Route
            path="/posts"
            element={
              isLoggedIn ? (
                <PostArticle />
              ) : (
                <Home
                  showAuth={showAuth ?? "login"}
                  setShowAuth={setShowAuth}
                  onLogin={handleLogin}
                  onSignup={handleSignup}
                  handleSwitchToSignup={handleSwitchToSignup}
                  handleSwitchToLogin={handleSwitchToLogin}
                  onGoogleLogin={handleGoogleLogin}
                  loginError={loginError}
                />
              )
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
