import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/resources';

const api = axios.create({ baseURL: API_BASE_URL });

// Convert API/HTTP errors into friendly Error messages.
const toError = (err) => {
  if (!err.response) {
    return new Error('Unable to reach the server. Please check that the backend is running.');
  }
  if (err.response.status === 404) {
    return new Error('Resource not found.');
  }
  if (err.response.status === 400) {
    const data = err.response.data;
    return new Error(data?.message || 'Invalid request data.');
  }
  if (err.response.status >= 500) {
    return new Error('Server error. Please try again later.');
  }
  return new Error('Request failed. Please check your input.');
};

// Get all resources, with optional search/status/environment filters.
export const getResources = async ({ search, environment, status } = {}) => {
  const params = {};
  if (search) params.search = search;
  if (environment && environment !== 'all') params.environment = environment;
  if (status && status !== 'all') params.status = status;
  try {
    const res = await api.get('/', { params });
    return res.data.data || [];
  } catch (err) {
    throw toError(err);
  }
};

// Get a single resource by id.
export const getResourceById = async (id) => {
  try {
    const res = await api.get(`/${id}`);
    return res.data.data || null;
  } catch (err) {
    throw toError(err);
  }
};

// Create a new resource.
export const createResource = async (resourceData) => {
  try {
    const res = await api.post('/', resourceData);
    return res.data.data || null;
  } catch (err) {
    throw toError(err);
  }
};

// Update an existing resource (PUT).
export const updateResource = async (id, resourceData) => {
  try {
    const res = await api.put(`/${id}`, resourceData);
    return res.data.data || null;
  } catch (err) {
    throw toError(err);
  }
};

// Delete a resource by id.
export const deleteResource = async (id) => {
  try {
    await api.delete(`/${id}`);
  } catch (err) {
    throw toError(err);
  }
};
