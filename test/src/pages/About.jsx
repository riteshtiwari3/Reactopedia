import React from 'react';
import aboutPic from "/public/about-pic.jpg";
import userPic from "/public/user-img.png";
import '../Components/Descriptioncard.css';
import '../Components/Footer'
import Footer from '../Components/Footer';

const Descriptioncard = () => {
  return (
    <section className="about-wrapper">
      <div className="about-container">
        {/* Left / About Intro */}
        <div className="about-left">
          <img
            src={aboutPic}
            alt="Coding Setup"
            className="about-image"
          />
          <div className="about-overlay">
            <h2>About Our Platform</h2>
            <p>
              At Reactopedia, our mission is to make learning React simple, accessible, and enjoyable for everyone. We strive to bring all essential React resources, guides, and tools together in one place, empowering developers of all levels to build amazing web applications with confidence.
            </p>
          </div>
        </div>

        {/* Right / Features */}
        <div className="about-features">
          <div className="feature-card">
            <span className="icon">🎨</span>
            <div>
              <h3>Modern CSS</h3>
              <p>We provide clean, maintainable, and reusable CSS to help you build beautiful interfaces faster.</p>
            </div>
          </div>

          <div className="feature-card">
            <span className="icon">📦</span>
            <div>
              <h3>Component Library</h3>
              <p>Access a wide variety of responsive and modular UI components for your React projects.</p>
            </div>
          </div>

          <div className="feature-card">
            <span className="icon">⚙️</span>
            <div>
              <h3>JavaScript Integration</h3>
              <p>Enhance interactivity with seamless JS support including React, Next.js, and more.</p>
            </div>
          </div>

          <div className="feature-card">
            <span className="icon">📚</span>
            <div>
              <h3>Developer Docs</h3>
              <p>Clear and concise documentation that makes integration and customization effortless.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Developers Section */}
      <div className="developers-section">
        <h2 className="developers-title">Meet the Developers</h2>
        <div className="developers-cards">
          <div className="developer-card">
            <img src={userPic} alt="Dev 1" className="developer-pic" />
            <h4>Divyansh</h4>
            <p>Role</p>
          </div>
          <div className="developer-card">
            <img src={userPic} alt="Dev 2" className="developer-pic" />
            <h4>Tamanna</h4>
            <p>Role</p>
          </div>
          <div className="developer-card">
            <img src={userPic} alt="Dev 3" className="developer-pic" />
            <h4>Ritesh</h4>
            <p>Role</p>
          </div>
          <div className="developer-card">
            <img src={userPic} alt="Dev 4" className="developer-pic" />
            <h4>Satvik</h4>
            <p>Role</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Descriptioncard;
