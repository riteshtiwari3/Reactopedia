import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <h3>Reactopedia</h3>
          <p>
            Reactopedia is a mini encyclopedia web app made with React. Explore topics, learn with ease, and discover curated content built for learners and developers.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/docs">Docs</Link>
          <Link to="/articles">Articles</Link>
          <Link to="/posts">Posts</Link>
          <Link to="/about">About</Link>
          
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Email: support@reactopedia.com</p>
          <p>Phone: +91 79XXXXXXXX</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-title">© 2025 Reactopedia. Crafted with passion & precision.</p>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" className="footer-logo" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" className="footer-logo" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" className="footer-logo" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" className="footer-logo" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;