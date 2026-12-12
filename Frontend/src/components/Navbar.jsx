import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getDashboardLink = () => {
    switch (user?.role) {
      case "DONOR":
        return "/donor/dashboard";
      case "NGO":
        return "/ngo/dashboard";
      case "ADMIN":
        return "/admin/dashboard";
      default:
        return "/";
    }
  };

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-brand" onClick={handleHomeClick}>
          <span className="brand-icon">♻</span> FoodRescue
        </Link>

        <div className="navbar-links">
          <Link to="/" onClick={handleHomeClick}>
            Home
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/how-it-works">
            How It Works
          </Link>

          {isAuthenticated && (
            <Link to={getDashboardLink()}>
              Dashboard
            </Link>
          )}
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <span className="navbar-user">
                Welcome, {user?.name}
              </span>

              <button
                className="navbar-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>

              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;