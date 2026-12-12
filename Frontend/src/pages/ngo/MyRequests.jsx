
import { useEffect, useState } from "react";
import {
  getMyRequests,
  cancelRequest,
  completeRequest,
} from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import "../../styles/Food.css";

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyRequests();
      setRequests(response.requests || []);
    } catch (err) {
      setError(err.message || "Unable to load your requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (requestId, action) => {
    const confirmation =
      action === "cancel"
        ? "Are you sure you want to cancel this request?"
        : "Confirm that you have picked up the food and mark it as completed?";

    if (!window.confirm(confirmation)) return;

    try {
      setUpdatingId(requestId);
      setError("");
      setMessage("");

      if (action === "cancel") {
        await cancelRequest(requestId);
        setMessage("Your request has been cancelled.");
      } else {
        await completeRequest(requestId);
        setMessage("Pickup marked as completed successfully.");
      }

      await fetchRequests();
    } catch (err) {
      setError(err.message || "Unable to update the request.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <Loading message="Loading your food requests..." />;
  }

  return (
    <main className="page-container">
      <section className="page-header">
        <div>
          <h1>My Food Requests</h1>
          <p>Track the status of your donation requests.</p>
        </div>

        <button className="btn btn-secondary" onClick={fetchRequests}>
          Refresh
        </button>
      </section>

      {error && <ErrorMessage message={error} />}

      {message && (
        <div className="success-message" role="status">
          {message}
        </div>
      )}

      {requests.length === 0 ? (
        <section className="empty-state">
          <h2>No requests yet</h2>
          <p>Browse available food donations to make your first request.</p>
        </section>
      ) : (
        <section className="request-list">
          {requests.map((request) => {
            const food = request.food || {};

            return (
              <article className="request-card" key={request._id}>
                <div className="request-card-header">
                  <div>
                    <h2>{food.title || "Food listing unavailable"}</h2>
                    <p>
                      Quantity: {food.quantity ?? "Not available"}
                    </p>
                  </div>

                  <span
                    className={`status-badge status-${request.status?.toLowerCase()}`}
                  >
                    {request.status}
                  </span>
                </div>

                <div className="request-details">
                  <p>
                    <strong>Pickup location:</strong>{" "}
                    {food.pickupAddress || "Not available"}
                  </p>

                  <p>
                    <strong>Food type:</strong>{" "}
                    {food.foodType || "Not available"}
                  </p>

                  <p>
                    <strong>Requested on:</strong>{" "}
                    {request.createdAt
                      ? new Date(request.createdAt).toLocaleDateString()
                      : "Not available"}
                  </p>

                  {request.message && (
                    <p>
                      <strong>Your message:</strong> {request.message}
                    </p>
                  )}
                </div>

                <div className="request-actions">
                  {request.status === "PENDING" && (
                    <button
                      className="btn btn-danger"
                      disabled={updatingId === request._id}
                      onClick={() => handleAction(request._id, "cancel")}
                    >
                      {updatingId === request._id
                        ? "Updating..."
                        : "Cancel Request"}
                    </button>
                  )}

                  {request.status === "ACCEPTED" && (
                    <button
                      className="btn btn-primary"
                      disabled={updatingId === request._id}
                      onClick={() => handleAction(request._id, "complete")}
                    >
                      {updatingId === request._id
                        ? "Updating..."
                        : "Mark Pickup Completed"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};

export default MyRequests;
