
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMyFoods, getDonorRequests } from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import FoodCard from "../../components/FoodCard";

const DonorDashboard = () => {
  const [foods, setFoods] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [foodResponse, requestResponse] = await Promise.all([
          getMyFoods(),
          getDonorRequests()
        ]);

        setFoods(foodResponse.foods || []);
        setRequests(requestResponse.requests || []);
      } catch (err) {
        setError(err.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Listings",
      value: foods.length,
      icon: "🍱"
    },
    {
      title: "Available Food",
      value: foods.filter((food) => food.status === "AVAILABLE").length,
      icon: "🥗"
    },
    {
      title: "Reserved Food",
      value: foods.filter((food) => food.status === "RESERVED").length,
      icon: "📦"
    },
    {
      title: "Picked Up",
      value: foods.filter((food) => food.status === "PICKED_UP").length,
      icon: "✅"
    }
  ];

  if (loading) {
    return <Loading message="Loading donor dashboard..." />;
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <span className="dashboard-label">DONOR PANEL</span>
            <h1>Donor Dashboard</h1>
            <p>
              Manage your surplus food donations and help
              communities in need.
            </p>
          </div>

          <Link
            to="/donor/create-food"
            className="primary-button"
          >
            + Add Food Listing
          </Link>
        </div>

        <ErrorMessage message={error} />

        {!error && (
          <>
            {/* Statistics */}
            <section className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <span className="stat-icon">{stat.icon}</span>
                  <div>
                    <h3>{stat.value}</h3>
                    <p>{stat.title}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Quick Actions */}
            <section className="dashboard-section">
              <h2>Quick Actions</h2>

              <div className="quick-actions">
                <Link to="/donor/create-food" className="action-card">
                  <span>➕</span>
                  <h3>Create Listing</h3>
                  <p>Add surplus food for donation.</p>
                </Link>

                <Link to="/donor/listings" className="action-card">
                  <span>🍱</span>
                  <h3>My Listings</h3>
                  <p>View and manage your food listings.</p>
                </Link>

                <Link to="/donor/requests" className="action-card">
                  <span>📩</span>
                  <h3>Food Requests</h3>
                  <p>
                    Review requests submitted by NGOs.
                    ({requests.filter((request) => request.status === "PENDING").length} pending)
                  </p>
                </Link>
              </div>
            </section>

            {/* Recent Listings */}
            <section className="dashboard-section">
              <div className="section-header">
                <h2>Recent Food Listings</h2>
                <Link to="/donor/listings">View All</Link>
              </div>

              {foods.length === 0 ? (
                <div className="empty-message">
                  <h3>No food listings yet</h3>
                  <p>
                    Start helping your community by sharing
                    surplus food.
                  </p>
                  <Link
                    to="/donor/create-food"
                    className="primary-button"
                  >
                    Create Your First Listing
                  </Link>
                </div>
              ) : (
                <div className="food-grid">
                  {foods.slice(0, 3).map((food) => (
                    <FoodCard
                      key={food._id}
                      food={food}
                      showDetails={false}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Request Summary */}
            <section className="dashboard-section">
              <div className="section-header">
                <h2>Request Summary</h2>
                <Link to="/donor/requests">Manage Requests</Link>
              </div>

              <div className="request-summary">
                <div>
                  <strong>
                    {requests.filter((r) => r.status === "PENDING").length}
                  </strong>
                  <span>Pending</span>
                </div>

                <div>
                  <strong>
                    {requests.filter((r) => r.status === "ACCEPTED").length}
                  </strong>
                  <span>Accepted</span>
                </div>

                <div>
                  <strong>
                    {requests.filter((r) => r.status === "COMPLETED").length}
                  </strong>
                  <span>Completed</span>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
};

export default DonorDashboard;
