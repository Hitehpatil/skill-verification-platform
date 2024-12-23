
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <div className="container">
       
        <nav className="navbar-container">
          <div className="navbar-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>

            {!isAuthenticated ? (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            ) : (
              <>
                <Link to="/profile">Profile</Link>
                <Link to="/test">Take Test</Link>
                <Link to="/feedback">Feedback</Link>
                <Link to="/settings">Settings</Link>
                <button onClick={handleLogout}>Logout</button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

