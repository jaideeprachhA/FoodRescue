import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { createFood } from "../../services/api";
import FoodForm from "../../components/FoodForm";
import ErrorMessage from "../../components/ErrorMessage";

import "../../styles/Food.css";
import "../../styles/Donor.css";

const CreateFood = () => {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [createdFood, setCreatedFood] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const primaryActionRef = useRef(null);

  const handleCreateFood = async (foodData) => {
    try {
      setError("");

      const response = await createFood(foodData);

      // Show the success popup instead of redirecting immediately
      setCreatedFood({
        title: response?.food?.title || foodData.title,
        quantity: foodData.quantity,
      });
    } catch (err) {
      setError(err.message || "Unable to create food listing.");
      throw err;
    }
  };

  const handleAddAnother = () => {
    setCreatedFood(null);
    setFormKey((previous) => previous + 1); // remounts FoodForm with empty fields
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewListings = () => {
    navigate("/donor/listings", { replace: true });
  };

  // Move focus into the popup and allow Esc to close it
  useEffect(() => {
    if (!createdFood) return;

    primaryActionRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") handleAddAnother();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [createdFood]);

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <span className="dashboard-label">DONOR PANEL</span>
            <h1>Create Food Listing</h1>
            <p>
              Share your surplus food with NGOs and help
              people in your community.
            </p>
          </div>

          <Link
            to="/donor/dashboard"
            className="secondary-button"
          >
            Back to Dashboard
          </Link>
        </div>

        <ErrorMessage message={error} />

        <section className="form-section">
          <h2>Food Donation Details</h2>

          <p>
            Provide accurate information about the food
            available for donation.
          </p>

          <FoodForm
            key={formKey}
            onSubmit={handleCreateFood}
            submitLabel="Publish Food Listing"
          />
        </section>
      </div>

      {createdFood && (
        <div className="success-overlay">
          <div
            className="success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <div className="success-check" aria-hidden="true">
              <svg viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="24" fill="none" />
                <path d="M14 27l8 8 16-17" fill="none" />
              </svg>
            </div>

            <h2 id="success-title">Food Listed Successfully!</h2>

            <p>
              <strong>{createdFood.title}</strong>
              {createdFood.quantity
                ? ` (${createdFood.quantity} servings)`
                : ""}{" "}
              is now live. NGOs nearby can see it and send
              a request.
            </p>

            <div className="success-actions">
              <button
                type="button"
                ref={primaryActionRef}
                className="primary-button"
                onClick={handleViewListings}
              >
                View My Listings
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={handleAddAnother}
              >
                Add Another Food
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CreateFood;