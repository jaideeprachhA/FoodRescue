import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import ErrorMessage from "../components/ErrorMessage";
import "../styles/Auth.css";

const Login = () => {
  const { login, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getDashboardPath = (role) => {
    switch (role) {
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

  if (isAuthenticated) {
    return <Navigate to={getDashboardPath(user?.role)} replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await login({
        email: formData.email.trim(),
        password: formData.password
      });

      navigate(getDashboardPath(response.user.role), {
        replace: true
      });
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-info">
          <span className="auth-brand">♻ FoodRescue</span>

          <h1>Welcome Back!</h1>

          <p>
            Login to your FoodRescue account and continue
            making a difference in your community.
          </p>

          <div className="auth-benefits">
            <p>✓ Connect with food donors</p>
            <p>✓ Reduce food waste</p>
            <p>✓ Help communities in need</p>
          </div>
        </div>

        <div className="auth-form-container">
          <h2>Login to Your Account</h2>
          <p className="auth-subtitle">
            Enter your credentials to continue.
          </p>

          <ErrorMessage message={error} />

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <p className="forgot-password-link">
  <Link to="/forgot-password">Forgot Password?</Link>
</p>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="auth-forgot">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button
              type="submit"
              className="primary-button auth-submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;