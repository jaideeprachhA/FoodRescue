
const API_BASE_URL = "https://foodrescue-x46a.onrender.com/api";

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...(options.body ? { body: JSON.stringify(options.body) } : {}),
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};

// AUTH APIs
export const registerUser = (userData) =>
  apiRequest("/auth/register", { method: "POST", body: userData });

export const loginUser = (credentials) =>
  apiRequest("/auth/login", { method: "POST", body: credentials });

export const getProfile = () => apiRequest("/auth/profile");

export const forgotPassword = (email) =>
  apiRequest("/auth/forgot-password", {
    method: "POST",
    body: { email },
  });

export const resetPassword = (token, password) =>
  apiRequest(`/auth/reset-password/${encodeURIComponent(token)}`, {
    method: "POST",
    body: { password },
  });

// FOOD APIs
export const getFoods = () => apiRequest("/foods");
export const getFoodById = (id) => apiRequest(`/foods/${id}`);
export const getMyFoods = () => apiRequest("/foods/my");

export const createFood = (foodData) =>
  apiRequest("/foods", { method: "POST", body: foodData });

export const updateFood = (id, foodData) =>
  apiRequest(`/foods/${id}`, { method: "PUT", body: foodData });

export const deleteFood = (id) =>
  apiRequest(`/foods/${id}`, { method: "DELETE" });

// FOOD REQUEST APIs
export const createFoodRequest = (requestData) =>
  apiRequest("/requests", { method: "POST", body: requestData });

export const getMyRequests = () => apiRequest("/requests/my");
export const getDonorRequests = () => apiRequest("/requests/donor");

export const acceptRequest = (id) =>
  apiRequest(`/requests/${id}/accept`, { method: "PUT" });

export const rejectRequest = (id) =>
  apiRequest(`/requests/${id}/reject`, { method: "PUT" });

export const cancelRequest = (id) =>
  apiRequest(`/requests/${id}/cancel`, { method: "PUT" });

export const completeRequest = (id) =>
  apiRequest(`/requests/${id}/complete`, { method: "PUT" });

// ADMIN APIs
export const getAdminStats = () => apiRequest("/admin/stats");
export const getAllUsers = () => apiRequest("/admin/users");
export const getAllFoods = () => apiRequest("/admin/foods");
export const getAllRequests = () => apiRequest("/admin/requests");

export const updateUserStatus = (id, isActive) =>
  apiRequest(`/admin/users/${id}/status`, {
    method: "PATCH",
    body: { isActive },
  });

export const deleteUser = (id) =>
  apiRequest(`/admin/users/${id}`, { method: "DELETE" });
