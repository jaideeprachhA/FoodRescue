
import { useEffect, useMemo, useState } from "react";
import { getAllFoods, deleteFood } from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import "../../styles/Dashboard.css";

const ManageFoods = () => {
  const [foods, setFoods] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllFoods();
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
      const matchesStatus =
        statusFilter === "ALL" || food.status === statusFilter;

      const matchesSearch =
        !keyword ||
        food.title?.toLowerCase().includes(keyword) ||
        food.pickupAddress?.toLowerCase().includes(keyword) ||
        food.donor?.name?.toLowerCase().includes(keyword);

      return matchesStatus && matchesSearch;
    });
  }, [foods, statusFilter, search]);

  const handleDelete = async (food) => {
    if (
      !window.confirm(
        `Are you sure you want to delete "${food.title}"?`
      )
    ) {
      return;
    }

    try {
      setDeletingId(food._id);
      setError("");
      setMessage("");

      await deleteFood(food._id);

      setFoods((currentFoods) =>
        currentFoods.filter((item) => item._id !== food._id)
      );

      setMessage(`"${food.title}" was deleted successfully.`);
    } catch (err) {
      setError(err.message || "Unable to delete this food listing.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <Loading message="Loading food listings..." />;
  }

  return (
    <main className="dashboard-container">
      <section className="dashboard-header">
        <div>
          <h1>Manage Food Listings</h1>
          <p>Review and manage all food donations.</p>
        </div>

        <button className="btn btn-secondary" onClick={fetchFoods}>
          Refresh
        </button>
      </section>

      {error && <ErrorMessage message={error} />}

      {message && (
        <div className="success-message" role="status">
          {message}
        </div>
      )}

      <section className="admin-filters">
        <input
          type="text"
          placeholder="Search by food name, location or donor..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="AVAILABLE">Available</option>
          <option value="RESERVED">Reserved</option>
          <option value="PICKED_UP">Picked Up</option>
          <option value="EXPIRED">Expired</option>
        </select>
      </section>

      <p className="results-summary">
        Showing <strong>{filteredFoods.length}</strong> of{" "}
        <strong>{foods.length}</strong> listings
      </p>

      {filteredFoods.length === 0 ? (
        <section className="empty-state">
          <h2>No food listings found</h2>
          <p>Try changing your search or status filter.</p>
        </section>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Food Name</th>
                <th>Quantity</th>
                <th>Food Type</th>
                <th>Donor</th>
                <th>Pickup Location</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredFoods.map((food) => (
                <tr key={food._id}>
                  <td>{food.title}</td>
                  <td>{food.quantity}</td>
                  <td>{food.foodType}</td>
                  <td>{food.donor?.name || "Unknown"}</td>
                  <td>{food.pickupAddress}</td>
                  <td>
                    <span
                      className={`status-badge status-${food.status?.toLowerCase()}`}
                    >
                      {food.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-small"
                      disabled={deletingId === food._id}
                      onClick={() => handleDelete(food)}
                    >
                      {deletingId === food._id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
};

export default ManageFoods;
