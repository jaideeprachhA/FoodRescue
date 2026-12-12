
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMyRequests } from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";

const NGODashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyRequests();
        setRequests(response.requests || []);
      } catch (err) {
        setError(err.message || "Unable to load NGO dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const stats = [
    {
      title: "Total Requests",
      value: requests.length,
      icon: "📋"
    },
    {
      title: "Pending Requests",
      value: requests.filter((r) => r.status === "PENDING").length,
      icon: "⏳"
    },
    {
      title: "Accepted Requests",
      value: requests.filter((r) => r.status === "ACCEPTED").length,
      icon: "🤝"
    },
    {
      title: "Completed Pickups",
      value: requests.filter((r) => r.status === "COMPLETED").length,
      icon: "✅"
    }
  ];

  if (loading) {
    return <Loading message="Loading NGO dashboard..." />;
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <span className="dashboard-label">NGO PANEL</span>
            <h1>NGO Dashboard</h1>
            <p>
              Discover surplus food, request donations and
              help communities in need.
            </p>
          </div>

          <Link to="/ngo/browse-food" className="primary-button">
            Browse Available Food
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
                <Link to="/ngo/browse-food" className="action-card">
                  <span>🔍</span>
                  <h3>Browse Food</h3>
                  <p>Discover available food donations.</p>
                </Link>

                <Link to="/ngo/requests" className="action-card">
                  <span>📋</span>
                  <h3>My Requests</h3>
                  <p>Track your submitted food requests.</p>
                </Link>
              </div>
            </section>

            {/* Recent Requests */}
            <section className="dashboard-section">
              <div className="section-header">
                <h2>Recent Requests</h2>
                <Link to="/ngo/requests">View All</Link>
              </div>

              {requests.length === 0 ? (
                <div className="empty-message">
                  <h3>No requests yet</h3>
                  <p>
                    Browse available food and submit your
                    first donation request.
                  </p>

                  <Link
                    to="/ngo/browse-food"
                    className="primary-button"
                  >
                    Browse Food
                  </Link>
                </div>
              ) : (
                <div className="request-list">
                  {requests.slice(0, 5).map((request) => (
                    <article
                      className="request-card"
                      key={request._id}
                    >
                      <div className="request-card-header">
                        <div>
                          <h3>
                            {request.food?.title || "Food listing"}
                          </h3>
                          <p>
                            Requested on{" "}
                            {new Date(
                              request.createdAt
                            ).toLocaleDateString()}
                          </p>
                        </div>

                        <span
                          className={`request-status ${request.status.toLowerCase()}`}
                        >
                          {request.status}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
};

export default NGODashboard;
