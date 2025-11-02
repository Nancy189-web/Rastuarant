import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container-app mt-5">
      <h2 className="text-3xl font-bold text-center mb-5">Welcome to the Review Platform 🍽</h2>
      <p className="text-center text-gray-700 mb-5">
        Explore and share your experiences — rate restaurants and review them easily.
      </p>

      <div className="row justify-content-center">
        {/* Restaurants Card */}
        <div className="col-md-4 mb-4">
          <Link to="/restaurants" className="text-decoration-none">
            <div className="card shadow-sm hover-scale">
              <div className="card-body text-center">
                <h5 className="card-title mb-3">Restaurants 🍽️</h5>
                <p className="card-text">
                  Browse restaurants, see ratings, and leave your own reviews.
                </p>
                <button className="btn btn-green mt-3">Go to Restaurants</button>
              </div>
            </div>
          </Link>
        </div>

        {/* My Reviews Card */}
        <div className="col-md-4 mb-4">
          <Link to="/reviews" className="text-decoration-none">
            <div className="card shadow-sm hover-scale">
              <div className="card-body text-center">
                <h5 className="card-title mb-3">My Reviews ⭐</h5>
                <p className="card-text">
                  View, edit, or delete your own reviews in one place.
                </p>
                <button className="btn btn-green mt-3">My Reviews</button>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
