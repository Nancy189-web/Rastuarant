import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import {
  auth,
  register,
  login,
  logout,
  createReview,
  getAllReviews,
  deleteReview,
} from "./firebase";
import "./styles.css";

import Sidebar from "./components/Sidebar";
import Reviews from "./components/Reviews";
import Restaurant from "./components/Restuarant";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Ratings from "./components/pages/Ratings";

function App() {
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [sidebarVisible, setSidebarVisible] = useState(true); // toggle sidebar

  // Track auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // Fetch all reviews
  const refreshReviews = async () => {
    const data = await getAllReviews();
    setReviews(data);
  };

  useEffect(() => {
    refreshReviews();
  }, []);

  return (
    <Router>
      <div className="app-layout">
        {sidebarVisible && <Sidebar user={user} onLogout={logout} />}

        <main
          className="main-content"
          style={{
            marginLeft: sidebarVisible ? "240px" : "0", // expand when sidebar is hidden
            transition: "margin-left 0.3s ease",
          }}
        >
          {/* Sidebar toggle button */}
          <button
            className="btn btn-green mb-4"
            onClick={() => setSidebarVisible(!sidebarVisible)}
          >
            {sidebarVisible ? "Hide Sidebar" : "Show Sidebar"}
          </button>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/ratings"
              element={
                <Ratings
                  reviews={reviews}
                  user={user}
                  deleteReview={deleteReview}
                  refreshReviews={refreshReviews}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/restaurants" element={<Restaurant />} />

            {/* Reviews (with create) */}
            <Route
              path="/reviews"
              element={
                user ? (
                  <Reviews
                    user={user}
                    reviews={reviews}
                    refreshReviews={refreshReviews}
                    createReview={createReview}
                    deleteReview={deleteReview}
                  />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* Authentication */}
            <Route
              path="/login"
              element={user ? <Navigate to="/reviews" replace /> : <Login onLogin={login} />}
            />
            <Route
              path="/register"
              element={user ? <Navigate to="/reviews" replace /> : <Register onRegister={register} />}
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
