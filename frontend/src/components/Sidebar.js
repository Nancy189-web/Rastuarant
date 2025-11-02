// src/components/Sidebar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ user, onLogout }) {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-title">My App</div>
        <nav className="sidebar-menu">
          <Link
            to="/"
            className={`sidebar-link ${location.pathname === "/" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/restaurants"
            className={`sidebar-link ${location.pathname === "/restaurants" ? "active" : ""}`}
          >
            Restaurants
          </Link>
          <Link
            to="/reviews"
            className={`sidebar-link ${location.pathname === "/reviews" ? "active" : ""}`}
          >
            Reviews
          </Link>
          <Link
            to="/ratings"
            className={`sidebar-link ${location.pathname === "/ratings" ? "active" : ""}`}
          >
            Ratings
          </Link>
          <Link
            to="/about"
            className={`sidebar-link ${location.pathname === "/about" ? "active" : ""}`}
          >
            About
          </Link>
        </nav>
      </div>

      <div className="sidebar-footer">
        {user ? (
          <>
            <div className="user-email">{user.email}</div>
            <button className="btn btn-green w-full" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-green w-full">
            Login
          </Link>
        )}
      </div>
    </aside>
  );
}
