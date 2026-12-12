
import { useEffect, useMemo, useState } from "react";
import {
  getAllUsers,
  updateUserStatus,
  deleteUser,
} from "../../services/api";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import "../../styles/Dashboard.css";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllUsers();
      setUsers(response.users || []);
    } catch (err) {
      setError(err.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesRole =
        roleFilter === "ALL" || user.role === roleFilter;

      const matchesSearch =
        !keyword ||
        user.name?.toLowerCase().includes(keyword) ||
        user.email?.toLowerCase().includes(keyword);

      return matchesRole && matchesSearch;
    });
  }, [users, roleFilter, search]);

  const handleStatusChange = async (user) => {
    const newStatus = !user.isActive;

    try {
      setUpdatingId(user._id);
      setError("");
      setMessage("");

      await updateUserStatus(user._id, newStatus);

      setUsers((currentUsers) =>
        currentUsers.map((item) =>
          item._id === user._id
            ? { ...item, isActive: newStatus }
            : item
        )
      );

      setMessage(
        `${user.name}'s account has been ${
          newStatus ? "activated" : "deactivated"
        }.`
      );
    } catch (err) {
      setError(err.message || "Unable to update account status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (user) => {
    if (
      !window.confirm(
        `Are you sure you want to permanently delete ${user.name}'s account?`
      )
    ) {
      return;
    }

    try {
      setUpdatingId(user._id);
      setError("");
      setMessage("");

      await deleteUser(user._id);

      setUsers((currentUsers) =>
        currentUsers.filter((item) => item._id !== user._id)
      );

      setMessage(`${user.name}'s account has been deleted.`);
    } catch (err) {
      setError(err.message || "Unable to delete user.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <Loading message="Loading registered users..." />;
  }

  return (
    <main className="dashboard-container">
      <section className="dashboard-header">
        <div>
          <h1>Manage Users</h1>
          <p>View and manage donor and NGO accounts.</p>
        </div>

        <button className="btn btn-secondary" onClick={fetchUsers}>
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
          placeholder="Search by name or email..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
        >
          <option value="ALL">All Roles</option>
          <option value="DONOR">Donors</option>
          <option value="NGO">NGOs</option>
          <option value="ADMIN">Admins</option>
        </select>
      </section>

      <p className="results-summary">
        Showing <strong>{filteredUsers.length}</strong> of{" "}
        <strong>{users.length}</strong> users
      </p>

      {filteredUsers.length === 0 ? (
        <section className="empty-state">
          <h2>No users found</h2>
          <p>Try changing your search or role filter.</p>
        </section>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Phone</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.phone || "—"}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        user.isActive
                          ? "status-available"
                          : "status-rejected"
                      }`}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {user.role !== "ADMIN" && (
                        <>
                          <button
                            className="btn btn-secondary btn-small"
                            disabled={updatingId === user._id}
                            onClick={() => handleStatusChange(user)}
                          >
                            {user.isActive ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            className="btn btn-danger btn-small"
                            disabled={updatingId === user._id}
                            onClick={() => handleDelete(user)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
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

export default ManageUsers;
