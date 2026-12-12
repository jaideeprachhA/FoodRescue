
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAdminStats } from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import "../../styles/Dashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdminStats();
        setStats(response.stats || response);
      } catch (err) {
        setError(err.message || "Unable to load admin statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <Loading message="Loading admin dashboard..." />;
  }

  const userStats = stats?.users || {};
  const foodStats = stats?.foods || {};
  const requestStats = stats?.requests || {};

  const cards = [
    {
      title: "Total Users",
      value: userStats.total ?? stats?.totalUsers ?? 0,
      description: "Registered platform users",
    },
    {
      title: "Donors",
      value: userStats.donors ?? stats?.totalDonors ?? 0,
      description: "Food donors",
    },
    {
      title: "NGOs",
      value: userStats.ngos ?? stats?.totalNGOs ?? 0,
      description: "Registered NGOs",
    },
    {
      title: "Food Listings",
      value: foodStats.total ?? stats?.totalFoods ?? 0,
      description: "Total food donations",
    },
    {
      title: "Pending Requests",
      value:
        requestStats.pending ?? stats?.pendingRequests ?? 0,
      description: "Waiting for donor response",
    },
    {
      title: "Completed Requests",
      value:
        requestStats.completed ?? stats?.completedRequests ?? 0,
      description: "Successfully completed pickups",
    },
  ];

  return (
    <main className="dashboard-container">
      <section className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Monitor and manage the FoodRescue platform.</p>
        </div>
      </section>

      {error && <ErrorMessage message={error} />}

      <section className="stats-grid">
        {cards.map((card) => (
          <article className="stat-card" key={card.title}>
            <h3>{card.title}</h3>
            <p className="stat-number">{card.value}</p>
            <span>{card.description}</span>
          </article>
        ))}
      </section>

      <section className="dashboard-section">
        <h2>Platform Management</h2>

        <div className="dashboard-actions">
          <Link to="/admin/users" className="dashboard-action-card">
            <h3>Manage Users</h3>
            <p>View users and manage account status.</p>
          </Link>

          <Link to="/admin/foods" className="dashboard-action-card">
            <h3>Manage Food Listings</h3>
            <p>Review all food donations on the platform.</p>
          </Link>

          <Link to="/admin/requests" className="dashboard-action-card">
            <h3>Manage Requests</h3>
            <p>Monitor NGO requests and their progress.</p>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
