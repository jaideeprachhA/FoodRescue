
import { useEffect, useState } from "react";

import {
  getDonorRequests,
  acceptRequest,
  rejectRequest
} from "../../services/api";

import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";

const DonorRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDonorRequests();
      setRequests(response.requests || []);
    } catch (err) {
      setError(err.message || "Unable to fetch food requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAction = async (requestId, action) => {
    try {
      setProcessingId(requestId);
      setError("");
      setSuccess("");

      if (action === "accept") {
        await acceptRequest(requestId);
        setSuccess("Food request accepted successfully!");
      } else {
        await rejectRequest(requestId);
        setSuccess("Food request rejected successfully!");
      }

      await fetchRequests();
    } catch (err) {
      setError(err.message || "Unable to process request.");
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return <Loading message="Loading NGO requests..." />;
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <span className="dashboard-label">DONOR PANEL</span>
            <h1>Food Requests</h1>
            <p>
              Review requests submitted by NGOs for your
              food donations.
            </p>
          </div>
        </div>

        <ErrorMessage message={error} />

        {success && (
          <p className="success-message" role="status">
            {success}
          </p>
        )}

        <section className="dashboard-section">
          <h2>All Requests ({requests.length})</h2>

          {requests.length === 0 ? (
            <div className="empty-message">
              <h3>No requests received yet</h3>
              <p>
                NGO requests will appear here when someone
                requests your food donations.
              </p>
            </div>
          ) : (
            <div className="request-list">
              {requests.map((request) => (
                <article className="request-card" key={request._id}>
                  <div className="request-card-header">
                    <div>
                      <h3>{request.food?.title || "Food listing"}</h3>
                      <p>
                        NGO: {request.ngo?.name || "Unknown NGO"}
                      </p>
                    </div>

                    <span
                      className={`request-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </div>

                  <div className="request-details">
                    <p>
                      <strong>Quantity:</strong>{" "}
                      {request.food?.quantity ?? "N/A"}
                    </p>

                    <p>
                      <strong>NGO Email:</strong>{" "}
                      {request.ngo?.email || "N/A"}
                    </p>

                    <p>
                      <strong>Phone:</strong>{" "}
                      {request.ngo?.phone || "N/A"}
                    </p>

                    <p>
                      <strong>Request Date:</strong>{" "}
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>

                    {request.message && (
                      <p>
                        <strong>NGO Message:</strong>{" "}
                        {request.message}
                      </p>
                    )}
                  </div>

                  {request.status === "PENDING" && (
                    <div className="request-actions">
                      <button
                        type="button"
                        className="primary-button"
                        disabled={processingId === request._id}
                        onClick={() => handleAction(request._id, "accept")}
                      >
                        {processingId === request._id
                          ? "Processing..."
                          : "Accept Request"}
                      </button>

                      <button
                        type="button"
                        className="danger-button"
                        disabled={processingId === request._id}
                        onClick={() => handleAction(request._id, "reject")}
                      >
                        Reject Request
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default DonorRequests;
