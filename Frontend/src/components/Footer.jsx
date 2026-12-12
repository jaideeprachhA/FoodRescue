
import { Link } from "react-router-dom";
import "../styles/Common.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>FoodRescue</h2>
          <p>
            Connecting surplus food with people who need it.
            Together, we can reduce food waste and build a better community.
          </p>
        </div>

        <nav className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/#about">About</Link>
          <Link to="/#how-it-works">How It Works</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FoodRescue. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
