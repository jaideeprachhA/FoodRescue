
import { useState } from "react";

const FoodForm = ({
  initialData = {},
  onSubmit,
  submitLabel = "Create Food Listing"
}) => {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    quantity: initialData.quantity || "",
    foodType: initialData.foodType || "VEGETARIAN",
    expiryDate: initialData.expiryDate
      ? new Date(initialData.expiryDate).toISOString().slice(0, 16)
      : "",
    pickupAddress: initialData.pickupAddress || ""
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

    if (Number(formData.quantity) < 1) {
      setError("Quantity must be at least 1.");
      return;
    }

    if (new Date(formData.expiryDate) <= new Date()) {
      setError("Expiry date must be in the future.");
      return;
    }

    try {
      setSubmitting(true);

      await onSubmit({
        ...formData,
        quantity: Number(formData.quantity),
        expiryDate: new Date(formData.expiryDate).toISOString()
      });
    } catch (err) {
      setError(err.message || "Unable to save food listing.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="food-form" onSubmit={handleSubmit}>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-group">
        <label htmlFor="title">Food Name</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Vegetable Rice"
          maxLength={100}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the available food..."
          maxLength={1000}
          rows={4}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Quantity</label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min="1"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="Enter quantity"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="foodType">Food Type</label>
        <select
          id="foodType"
          name="foodType"
          value={formData.foodType}
          onChange={handleChange}
          required
        >
          <option value="VEGETARIAN">Vegetarian</option>
          <option value="NON_VEGETARIAN">Non-Vegetarian</option>
          <option value="VEGAN">Vegan</option>
          <option value="OTHER">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="expiryDate">Expiry Date and Time</label>
        <input
          id="expiryDate"
          name="expiryDate"
          type="datetime-local"
          value={formData.expiryDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="pickupAddress">Pickup Address</label>
        <textarea
          id="pickupAddress"
          name="pickupAddress"
          value={formData.pickupAddress}
          onChange={handleChange}
          placeholder="Enter food pickup address"
          maxLength={300}
          rows={3}
          required
        />
      </div>

      <button
        type="submit"
        className="primary-button"
        disabled={submitting}
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
};

export default FoodForm;
