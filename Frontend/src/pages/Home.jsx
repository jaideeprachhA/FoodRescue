import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getFoods } from "../services/api";
import FoodCard from "../components/FoodCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import "../styles/Food.css";
import "../styles/Home.css";

// Space left for the sticky navbar (~77px) plus a little breathing room
const NAVBAR_OFFSET = 90;

// Returns the nearest ancestor that actually scrolls, or null when the
// window itself is the scroller (the normal case).
const getScrollParent = (element) => {
  let parent = element.parentElement;

  while (
    parent &&
    parent !== document.body &&
    parent !== document.documentElement
  ) {
    const { overflowY } = window.getComputedStyle(parent);

    if (
      /(auto|scroll|overlay)/.test(overflowY) &&
      parent.scrollHeight > parent.clientHeight
    ) {
      return parent;
    }

    parent = parent.parentElement;
  }

  return null;
};

// Scrolls to the element with the given id. Returns false if it
// does not exist yet.
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (!element) return false;

  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches
    ? "auto"
    : "smooth";

  const container = getScrollParent(element);

  if (container) {
    const top =
      element.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop -
      16;

    container.scrollTo({ top: Math.max(top, 0), behavior });
  } else {
    const top =
      element.getBoundingClientRect().top +
      window.scrollY -
      NAVBAR_OFFSET;

    window.scrollTo({ top: Math.max(top, 0), behavior });
  }

  return true;
};

const Home = () => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchFoods = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getFoods();
        setFoods(response.foods || []);
      } catch (err) {
        setError(err.message || "Unable to load food listings.");
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, [isAuthenticated]);

  // Scroll to #about / #how-it-works after the page has rendered.
  // Re-runs on every navigation (location.key), so clicking the same
  // link twice still scrolls. Polls briefly in case the section is
  // not in the DOM yet.
  useEffect(() => {
    if (!location.hash) return;

    let sectionId = location.hash.slice(1);
    try {
      sectionId = decodeURIComponent(sectionId);
    } catch {
      // keep the raw value if the hash is malformed
    }

    const startedAt = performance.now();
    let frame;

    const attempt = () => {
      if (scrollToSection(sectionId)) return;

      if (performance.now() - startedAt < 3000) {
        frame = requestAnimationFrame(attempt);
      }
    };

    frame = requestAnimationFrame(attempt);

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            REDUCE WASTE. SHARE HOPE.
          </span>

          <h1>
            Share More Food.
            <br />
            <span>Waste Less.</span>
          </h1>

          <p>
            FoodRescue connects restaurants, food donors and
            NGOs to make sure surplus food reaches people
            who need it.
          </p>

          <div className="hero-buttons">
            {!isAuthenticated ? (
              <>
                <Link to="/register" className="primary-button">
                  Get Started
                </Link>

                <Link to="/login" className="secondary-button">
                  Login
                </Link>
              </>
            ) : (
              <Link
                to={
                  user?.role === "DONOR"
                    ? "/donor/dashboard"
                    : user?.role === "NGO"
                    ? "/ngo/dashboard"
                    : "/admin/dashboard"
                }
                className="primary-button"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-illustration">
            <span>🥗</span>
            <span>🍎</span>
            <span>🥕</span>
            <span>🍞</span>
            <div className="hero-illustration-text">
              <h3>Food is meant to be shared.</h3>
              <p>Every meal can make a difference.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="about" className="mission-section">
        <div className="section-heading">
          <span>OUR MISSION</span>
          <h2>Turning Surplus Food Into Hope</h2>
          <p>
            Instead of throwing away extra food, donors can
            share it with NGOs and help communities in need.
          </p>
        </div>

        <div className="mission-cards">
          <div className="mission-card">
            <span>🍽️</span>
            <h3>Donate Food</h3>
            <p>
              Restaurants and event organizers can list
              their surplus food.
            </p>
          </div>

          <div className="mission-card">
            <span>🤝</span>
            <h3>Connect With NGOs</h3>
            <p>
              NGOs can discover available food and request
              donations.
            </p>
          </div>

          <div className="mission-card">
            <span>❤️</span>
            <h3>Make An Impact</h3>
            <p>
              Donors and NGOs work together to reduce food
              waste and support communities.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-section">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Simple Steps</h2>
        </div>

        <div className="steps-container">
          <div className="step-card">
            <span className="step-number">01</span>
            <h3>List Surplus Food</h3>
            <p>
              Donors provide food details, quantity and
              pickup information.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <h3>Request Food</h3>
            <p>
              NGOs browse available food and submit
              donation requests.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <h3>Collect Food</h3>
            <p>
              Donors approve requests and NGOs confirm
              successful pickup.
            </p>
          </div>
        </div>
      </section>

      {/* Available Food Section */}
      {isAuthenticated && (
        <section className="available-food-section">
          <div className="section-heading">
            <span>FOOD DISCOVERY</span>
            <h2>Available Food Listings</h2>
            <p>Explore recently listed surplus food.</p>
          </div>

          {loading && (
            <Loading message="Loading food listings..." />
          )}

          <ErrorMessage message={error} />

          {!loading && !error && foods.length === 0 && (
            <p className="empty-message">
              No available food listings at the moment.
            </p>
          )}

          {!loading && foods.length > 0 && (
            <div className="food-grid">
              {foods.slice(0, 6).map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          )}

          {user?.role === "NGO" && (
            <Link to="/ngo/browse-food" className="primary-button">
              Browse All Food
            </Link>
          )}
        </section>
      )}

      {/* Call To Action */}
      {!isAuthenticated && (
        <section className="cta-section">
          <h2>Be Part of the Change</h2>
          <p>
            Join FoodRescue and help make surplus food
            available to communities that need it.
          </p>

          <Link to="/register" className="primary-button">
            Join FoodRescue
          </Link>
        </section>
      )}
    </main>
  );
};

export default Home;