
import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../services/api";
import "../styles/Auth.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resetUrl, setResetUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setResetUrl("");
    setLoading(true);

    try {
      const response = await forgotPassword(email);
      setMessage(response.message);
      setResetUrl(response.resetUrl || "");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Forgot Password?</h1>
        <p>Enter your registered email address.</p>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading ? "Processing..." : "Request Reset Link"}
          </button>
        </form>

        {resetUrl && (
          <p className="success-message">
            <a href={resetUrl}>Click here to reset your password</a>
          </p>
        )}

        <p>
          Remember your password? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
};

export default ForgotPassword;
