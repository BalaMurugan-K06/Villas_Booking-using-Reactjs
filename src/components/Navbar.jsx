// import React from 'react';
// import { Link } from 'react-router-dom';
// import './Navbar.css';

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="container">
//         <div className="navbar-content">
//           <div className="logo">
//             <Link to="/">TravelEase</Link>
//           </div>
          
//           <div className="nav-links">
//             <Link to="/">Home</Link>
//             <Link to="/results">Destinations</Link>
//             <Link to="/profile">Profile</Link>
//           </div>
          
//           <div className="auth-buttons">
//             <button className="btn btn-secondary">Sign In</button>
//             <button className="btn btn-primary">Sign Up</button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="logo">
            <Link to="/">TravelEase</Link>
          </div>
          
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/results">Destinations</Link>
            {isAuthenticated && <Link to="/profile">Profile</Link>}
          </div>
          
          <div className="auth-buttons">
            {isAuthenticated ? (
              <div className="user-menu">
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login">
                  <button className="btn btn-secondary">Sign In</button>
                </Link>
                <Link to="/register">
                  <button className="btn btn-primary">Sign Up</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;