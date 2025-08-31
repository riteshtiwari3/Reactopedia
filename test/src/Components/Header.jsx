import { useRef, useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import reactLogo from "/public/react.svg";
import { MdMenu } from "react-icons/md";
import useArticleStore from "../store/useArticleStore";
import "./Header.css";

const Header = ({ onShowAuth, isLoggedIn, onLogout }) => {
  const [menuOnly, setMenuOnly] = useState(true);
  const [showDesktopDropdown, setShowDesktopDropdown] = useState(false);
  const [showMobileDropdown, setShowMobileDropdown] = useState(false);

  const desktopDropdownRef = useRef();
  const mobileDropdownRef = useRef();
  const mobileMenuRef = useRef();

  const currentUser = useArticleStore((state) => state.currentUser);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs" },
    { label: "Articles", href: "/articles" },
    { label: "Posts", href: "/posts" },
    { label: "About", href: "/about" },
  ];

  const location = useLocation();
  const activeIndex = navItems.findIndex((item) => item.href === location.pathname);
  const navbarContainerClass = `navbar-container${isLoggedIn ? " center-nav" : ""}`;

  // ✅ Close dropdowns and mobile nav when logged in
  useEffect(() => {
    if (isLoggedIn) {
      setShowDesktopDropdown(false);
      setShowMobileDropdown(false);
      setMenuOnly(true); // close mobile menu
    }
  }, [isLoggedIn]);

  // ✅ Close desktop dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(e.target)) {
        setShowDesktopDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Close mobile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(e.target)) {
        setShowMobileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutsideMenu = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMenuOnly(true);
      }
    };
    if (!menuOnly) {
      document.addEventListener("mousedown", handleClickOutsideMenu);
    }
    return () => document.removeEventListener("mousedown", handleClickOutsideMenu);
  }, [menuOnly]);

  const getInitial = () => {
    return currentUser?.charAt(0)?.toUpperCase() || "U";
  };

  return (
    <nav className="navbar">
      {/* Desktop Navbar */}
      <div className={navbarContainerClass}>
        <div className="navbar-image">
          <img src={reactLogo} alt="Reactopedia" />
        </div>
        <div className="navbar-logo">
          <h4>Reactopedia</h4>
        </div>
        <ul className="navbar-links">
          {navItems.map((item, idx) => (
            <li key={item.label} className={activeIndex === idx ? "active" : ""}>
              <Link to={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>

        <div className="btns">
          {!isLoggedIn ? (
            <>
              <button className="Login" onClick={() => onShowAuth("login")}>Login</button>
              <button className="Signup" onClick={() => onShowAuth("signup")}>SignUp</button>
            </>
          ) : (
            <div className="profile-dropdown" ref={desktopDropdownRef}>
              <div className="avatar" onClick={() => setShowDesktopDropdown(prev => !prev)} title={currentUser}>
                {getInitial()}
              </div>
              {showDesktopDropdown && (
                <div className="dropdown-menu">
                  <span className="dropdown-username">Hi, {currentUser}</span>
                  <button className="dropdown-logout" onClick={onLogout}>Logout</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Avatar at Top-Right */}
      {isLoggedIn && (
        <div className="mobile-avatar" ref={mobileDropdownRef}>
          <div className="avatar" onClick={() => setShowMobileDropdown(prev => !prev)} title={currentUser}>
            {getInitial()}
          </div>
          {showMobileDropdown && (
            <div className="dropdown-menu">
              <span className="dropdown-username">Hi, {currentUser}</span>
              <button className="dropdown-logout" onClick={onLogout}>Logout</button>
            </div>
          )}
        </div>
      )}

      {/* Mobile Navbar */}
      <div className="nav-toggle" ref={mobileMenuRef}>
        <div className="toggle-icon">
          <button className="navbar-toggle" onClick={() => setMenuOnly(!menuOnly)}>
            <MdMenu />
          </button>
          <div className="toggle-name">
            <h4>Reactopedia</h4>
          </div>
        </div>

        {!menuOnly && (
          <>
            <div className="toggle-nav-links">
              <ul>
                {navItems.map((item, idx) => (
                  <li key={item.label} className={activeIndex === idx ? "active" : ""}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="toggle-btns">
              {!isLoggedIn ? (
                <>
                  <button className="toggle-login" onClick={() => onShowAuth("login")}>Login</button>
                  <button className="toggle-signup" onClick={() => onShowAuth("signup")}>SignUp</button>
                </>
              ) : (
                <button className="toggle-logout" onClick={onLogout}>Logout</button>
              )}
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;
