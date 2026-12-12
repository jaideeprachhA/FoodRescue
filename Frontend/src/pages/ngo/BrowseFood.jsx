
import { useEffect, useMemo, useState } from "react";
import { getFoods } from "../../services/api";
import FoodCard from "../../components/FoodCard";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import "../../styles/Food.css";

const BrowseFood = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [foodType, setFoodType] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  useEffect(() => {
    fetchFoods();
  }, []);

  const filteredFoods = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return foods.filter((food) => {
      const matchesSearch =
        !keyword ||
        food.title?.toLowerCase().includes(keyword) ||
        food.description?.toLowerCase().includes(keyword) ||
        food.pickupAddress?.toLowerCase().includes(keyword);

      const matchesType =
        foodType === "ALL" || food.foodType === foodType;

      return matchesSearch && matchesType;
    });
  }, [foods, search, foodType]);

  if (loading) {
    return <Loading message="Finding available food donations..." />;
  }

  return (
    <main className="page-container">
      <section className="page-header">
        <div>
          <h1>Browse Food Donations</h1>
          <p>
            Discover surplus food available from donors and request
            donations for your NGO.
          </p>
        </div>

        <button className="btn btn-secondary" onClick={fetchFoods}>
          Refresh Listings
        </button>
      </section>

      {error && <ErrorMessage message={error} />}

      <section className="food-filters">
        <input
          type="text"
          placeholder="Search by food name, description or location..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={foodType}
          onChange={(event) => setFoodType(event.target.value)}
        >
          <option value="ALL">All Food Types</option>
          <option value="VEGETARIAN">Vegetarian</option>
          <option value="NON_VEGETARIAN">Non-Vegetarian</option>
          <option value="VEGAN">Vegan</option>
          <option value="OTHER">Other</option>
        </select>
      </section>

      <div className="results-summary">
        <p>
          Showing <strong>{filteredFoods.length}</strong> of{" "}
          <strong>{foods.length}</strong> available listings
        </p>
      </div>

      {filteredFoods.length > 0 ? (
        <section className="food-grid">
          {filteredFoods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2>No food donations found</h2>
          <p>
            Try changing your search or selecting a different food type.
          </p>
        </section>
      )}
    </main>
  );
};

export default BrowseFood;
