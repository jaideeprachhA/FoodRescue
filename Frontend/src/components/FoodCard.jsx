
import { Link } from "react-router-dom";

const FoodCard = ({ food, showDetails = true }) => {
  if (!food) return null;

  const expiryDate = new Date(food.expiryDate);
  const isExpired = expiryDate <= new Date();

  return (
    <div className="food-card">
      <div className="food-card-header">
        <span
          className={`food-type ${
            food.foodType === "VEGETARIAN" ||
            food.foodType === "VEGAN"
              ? "veg"
              : "non-veg"
          }`}
        >
          {food.foodType?.replace("_", " ") || "OTHER"}
        </span>

        <span className="food-status">
          {food.status}
        </span>
      </div>

      <div className="food-card-body">
        <h3>{food.title}</h3>

        <p className="food-description">
          {food.description}
        </p>

        <div className="food-info">
          <p>
            <strong>Quantity:</strong> {food.quantity}
          </p>

          <p>
            <strong>Expires:</strong>{" "}
            {Number.isNaN(expiryDate.getTime())
              ? "Not specified"
              : expiryDate.toLocaleDateString()}
          </p>

          <p>
            <strong>Pickup:</strong>{" "}
            {food.pickupAddress}
          </p>

          {food.donor?.name && (
            <p>
              <strong>Donor:</strong> {food.donor.name}
            </p>
          )}
        </div>

        {showDetails && (
          <Link
            to={`/foods/${food._id}`}
            className="food-details-button"
          >
            View Details
          </Link>
        )}
      </div>

      {isExpired && (
        <p className="food-expired">
          This food listing has expired.
        </p>
      )}
    </div>
  );
};

export default FoodCard;
