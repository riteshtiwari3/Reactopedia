import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import Login from "../Components/Login";
import Signup from "../Components/Signup";
import "../Components/Home.css";

function Home({
  showAuth,
  setShowAuth,
  onLogin,
  onSignup,
  loginError,
  handleSwitchToSignup,
  handleSwitchToLogin,
  onGoogleLogin,
}) {
  const cardClass = "main-container glass-3d";
  const navigate = useNavigate(); // ✅ Initialize useNavigate

  return (
    <div className="main">
      <div className="animated-bg">
        <div className="bg-shape shape1"></div>
        <div className="bg-shape shape2"></div>
        <div className="bg-shape shape3"></div>
      </div>

      {showAuth === "login" && (
        <Login
          onClose={() => setShowAuth(null)}
          onLogin={onLogin}
          onSwitchToSignup={handleSwitchToSignup}
          loginError={loginError}
          onGoogleLogin={onGoogleLogin}
        />
      )}

      {showAuth === "signup" && (
        <Signup
          onClose={() => setShowAuth(null)}
          onSignup={onSignup}
          onSwitchToLogin={handleSwitchToLogin}
        />
      )}

      {!showAuth && (
        <div className={cardClass}>
          <h1 className="home-heading">Reactopedia</h1>
          <p className="home-subheading">-Where React meets clarity-</p>
          <div className="home-btns">
            {/* ✅ Updated buttons to navigate */}
            <button className="home-btn explore" onClick={() => navigate("/articles")}>
              Explore More
            </button>
            <button className="home-btn learn" onClick={() => navigate("/docs")}>
              Learn More
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
