
import { useEffect, useState } from "react";

import {
  getMyFoods,
  updateFood,
  deleteFood
} from "../../services/api";

import FoodCard from "../../components/FoodCard";
import FoodForm from "../../components/FoodForm";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";

const MyListings = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingFood, setEditingFood] = useState(null);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyFoods();
      setFoods(response.foods || []);
    } catch (err) {
      setError(err.message || "Unable to fetch your listings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleUpdate = async (foodData) => {
    try {
      await updateFood(editingFood._id, foodData);

      setEditingFood(null);
      setSuccess("Food listing updated successfully!");
      await fetchFoods();
    } catch (err) {
      throw err;
    }
  };

  const handleDelete = async (foodId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this food listing?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteFood(foodId);

      setSuccess("Food listing deleted successfully!");
      await fetchFoods();
    } catch (err) {
      setError(err.message || "Unable to delete food listing.");
    }
  };

  if (loading) {
    return <Loading message="Loading your food listings..." />;
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <span className="dashboard-label">DONOR PANEL</span>
            <h1>My Food Listings</h1>
            <p>Manage your surplus food donations.</p>
          </div>
        </div>

        <ErrorMessage message={error} />

        {success && (
          <p className="success-message" role="status">
            {success}
          </p>
        )}

        {editingFood && (
          <section className="edit-food-section">
            <div className="section-header">
              <h2>Edit Food Listing</h2>

              <button
                type="button"
                className="secondary-button"
                onClick={() => setEditingFood(null)}
              >
                Cancel
              </button>
            </div>

            <FoodForm
              initialData={editingFood}
              onSubmit={handleUpdate}
              submitLabel="Update Food Listing"
            />
          </section>
        )}

        <section className="dashboard-section">
          <div className="section-header">
            <h2>Your Donations ({foods.length})</h2>
          </div>

          {foods.length === 0 ? (
            <div className="empty-message">
              <h3>No listings found</h3>
              <p>You haven't created any food listings yet.</p>
            </div>
          ) : (
            <div className="food-grid">
              {foods.map((food) => (
                <div className="managed-food-card" key={food._id}>
                  <FoodCard food={food} showDetails={false} />

                  <div className="food-management-actions">
                    <button
                      type="button"
                      className="secondary-button"
                      disabled={food.status !== "AVAILABLE"}
                      onClick={() => {
                        setEditingFood(food);
                        setSuccess("");
                        setError("");
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth"
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="danger-button"
                      disabled={food.status !== "AVAILABLE"}
                      onClick={() => handleDelete(food._id)}
                    >
                      Delete
                    </button>
                  </div>

                  {food.status !== "AVAILABLE" && (
                    <p className="management-note">
                      Only available listings can be edited or deleted.
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default MyListings;
