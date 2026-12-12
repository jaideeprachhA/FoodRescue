
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import {
  getFoodById,
  createFoodRequest
} from "../services/api";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const FoodDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchFood = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getFoodById(id);
        setFood(response.food);
      } catch (err) {
        setError(err.message || "Unable to load food details.");
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

  const handleRequest = async () => {
    try {
      setRequesting(true);
      setError("");
      setSuccess("");

      await createFoodRequest({
        foodId: food._id,
        message
      });

      setSuccess("Food request submitted successfully!");
      setMessage("");
    } catch (err) {
      setError(err.message || "Unable to submit food request.");
    } finally {
      setRequesting(false);
    }
  };

  if (loading) {
    return <Loading message="Loading food details..." />;
  }

  if (error && !food) {
    return (
      <main className="food-details-page">
        <ErrorMessage message={error} />
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  if (!food) {
    return <p>Food listing not found.</p>;
  }

  const isAvailable =
    food.status === "AVAILABLE" &&
    new Date(food.expiryDate) > new Date();

  return (
    <main className="food-details-page">
      <div className="food-details-container">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <div className="food-details-card">
          <div className="food-details-header">
            <span className="food-type">
              {food.foodType?.replace("_", " ")}
            </span>

            <span className="food-status">
              {food.status}
            </span>
          </div>

          <h1>{food.title}</h1>

          <p className="food-details-description">
            {food.description}
          </p>

          <div className="food-details-info">
            <p>
              <strong>Quantity:</strong> {food.quantity}
            </p>

            <p>
              <strong>Food Type:</strong>{" "}
              {food.foodType?.replace("_", " ")}
            </p>

            <p>
              <strong>Expiry:</strong>{" "}
              {new Date(food.expiryDate).toLocaleString()}
            </p>

            <p>
              <strong>Pickup Address:</strong>{" "}
              {food.pickupAddress}
            </p>

            <p>
              <strong>Donor:</strong>{" "}
              {food.donor?.name || "Food Donor"}
            </p>
          </div>

          <ErrorMessage message={error} />

          {success && (
            <p className="success-message" role="status">
              {success}
            </p>
          )}

          {user?.role === "NGO" && isAvailable && (
            <div className="request-section">
              <h2>Request This Food</h2>

              <label htmlFor="requestMessage">
                Message to Donor (Optional)
              </label>

              <textarea
                id="requestMessage"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write a message to the donor..."
                maxLength={500}
                rows={4}
              />

              <button
                type="button"
                className="primary-button"
                onClick={handleRequest}
                disabled={requesting}
              >
                {requesting ? "Submitting..." : "Request Food"}
              </button>
            </div>
          )}

          {!isAvailable && (
            <p className="unavailable-message">
              This food listing is no longer available.
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default FoodDetails;
