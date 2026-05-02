const BASE_URL = "http://localhost:8080/api";

const getToken = () => localStorage.getItem("token");

const request = async (method, url, data = null) => {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const config = { method, headers };
  if (data) config.body = JSON.stringify(data);

  const response = await fetch(`${BASE_URL}${url}`, config);

  // Handle empty responses (e.g. 204 No Content)
  const text = await response.text();
  if (!text) return { success: true, data: null };

  let result;
  try {
    result = JSON.parse(text);
  } catch {
    throw new Error("Invalid server response");
  }

  if (!response.ok) throw new Error(result.message || "Request failed");
  return result;
};

export const authAPI = {
  logout: (email) => request("POST", `/auth/logout?email=${encodeURIComponent(email)}`),
  login: (email, password, role) =>
    request("POST", "/auth/login", { email, password, role }),
  register: (name, email, password) =>
    request("POST", "/auth/register", { name, email, password }),
};

export const servicesAPI = {
  getAll: () => request("GET", "/services"),
  getById: (id) => request("GET", `/services/${id}`),
  search: (keyword) => request("GET", `/services/search?keyword=${keyword}`),
  create: (data) => request("POST", "/services", data),
  update: (id, data) => request("PUT", `/services/${id}`, data),
  delete: (id) => request("DELETE", `/services/${id}`),
};

export const infrastructureAPI = {
  getAll: () => request("GET", "/infrastructure"),
  getById: (id) => request("GET", `/infrastructure/${id}`),
  create: (data) => request("POST", "/infrastructure", data),
  update: (id, data) => request("PUT", `/infrastructure/${id}`, data),
  delete: (id) => request("DELETE", `/infrastructure/${id}`),
};

export const amenitiesAPI = {
  getAll: () => request("GET", "/amenities"),
  getById: (id) => request("GET", `/amenities/${id}`),
  search: (keyword) => request("GET", `/amenities/search?keyword=${keyword}`),
};

export const issuesAPI = {
  getAll: () => request("GET", "/issues"),
  getById: (id) => request("GET", `/issues/${id}`),
  create: (data) => request("POST", "/issues", data),
  updateStatus: (id, status) =>
    request("PATCH", `/issues/${id}/status`, { status }),
  delete: (id) => request("DELETE", `/issues/${id}`),
};

export const feedbackAPI = {
  getAll: () => request("GET", "/feedback"),
  getByAmenity: (amenityId) => request("GET", `/feedback/amenity/${amenityId}`),
  create: (data) => request("POST", "/feedback", data),
};
export const adminUsersAPI = {
  getAllUsers: () => request("GET", "/admin/users"),
  getOnlineUsers: () => request("GET", "/admin/users/online"),
  sendEmailToUser: (userId, subject, message) =>
    request("POST", `/admin/users/${userId}/send-email`, { subject, message }),
  markOffline: (userId) => request("POST", `/admin/users/${userId}/logout`),
};
