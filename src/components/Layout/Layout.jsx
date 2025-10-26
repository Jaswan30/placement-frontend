import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Layout.css";

const Layout = ({ children }) => {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/admin-login" ||
    location.pathname === "/student-login";

  return (
    <div className="layout">
      {!hideNavbar && (
        <nav className="navbar">
          <div className="navbar-left">
            <h2>College Placement Portal</h2>
          </div>
          
        </nav>
      )}

      <main>{children}</main>

      {!hideNavbar && (
        <footer className="footer">
          © 2025 College Placement Portal
        </footer>
      )}
    </div>
  );
};

export default Layout;
