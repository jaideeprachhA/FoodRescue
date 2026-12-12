
import { useEffect, useMemo, useState } from "react";
import { getAllRequests } from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import "../../styles/Dashboard.css";

const ManageRequests = () => {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllRequests();
      setRequests(response.requests || []);
    } catch (err) {
      setError(err.message || "Unable to load donation requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesStatus =
        statusFilter === "ALL" || request.status === statusFilter;

      const matchesSearch =
        !keyword ||
        request.food?.title?.toLowerCase().includes(keyword) ||
        request.ngo?.name?.toLowerCase().includes(keyword) ||
        request.ngo?.email?.toLowerCase().includes(keyword) ||
        request.food?.donor?.name?.toLowerCase().includes(keyword);

      return matchesStatus && matchesSearch;
    });
  }, [requests, statusFilter, search]);

  if (loading) {
    return <Loading message="Loading donation requests..." />;
  }

  return (
    <main className="dashboard-container">
      <section className="dashboard-header">
        <div>
          <h1>Manage Requests</h1>
          <p>Monitor donation requests across the platform.</p>
        </div>

        <button className="btn btn-secondary" onClick={fetchRequests}>
          Refresh
        </button>
      </section>

      {error && <ErrorMessage message={error} />}

      <section className="admin-filters">
        <input
          type="text"
          placeholder="Search by food, NGO or donor..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="ACCEPTED">Accepted</option>
          <option value="REJECTED">Rejected</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </section>

      <p className="results-summary">
        Showing <strong>{filteredRequests.length}</strong> of{" "}
        <strong>{requests.length}</strong> requests
      </p>

      {filteredRequests.length === 0 ? (
        <section className="empty-state">
          <h2>No requests found</h2>
          <p>Try changing your search or status filter.</p>
        </section>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Food</th>
                <th>NGO</th>
                <th>Donor</th>
                <th>Request Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request._id}>
                  <td>{request.food?.title || "Unavailable"}</td>
                  <td>
                    {request.ngo?.name || "Unknown"}
                    <br />
                    <small>{request.ngo?.email || ""}</small>
                  </td>
                  <td>
                    {request.food?.donor?.name || "Unknown"}
                  </td>
                  <td>
                    {request.createdAt
                      ? new Date(request.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td>
                    <span
                      className={`status-badge status-${request.status?.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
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

export default ManageRequests;
