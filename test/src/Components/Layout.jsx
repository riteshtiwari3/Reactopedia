import React from "react";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const location = useLocation();
  const hideFooter = location.pathname.startsWith("/docs");

  return (
    <div className="app-layout">
      <div className="main-content">
        {children}
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
};

export default Layout;