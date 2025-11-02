import React from 'react';

export default function NavbarTop({ user, onLogout }){
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <a className="navbar-brand" href="/">Reviews</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
                <li className="nav-item"><span className="nav-link">{user.email}</span></li>
                <li className="nav-item"><button className="btn btn-outline-secondary" onClick={onLogout}>Logout</button></li>
              </>
            ) : (
              <li className="nav-item"><span className="nav-link">Please sign in</span></li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
