import axios from "axios";

const API_URL = "http://127.0.0.1:5000/auth";

export const login = async (username, password) => {
  const response = await axios.post(`${API_URL}/login`, { username, password });
  const token = response.data.access_token;
  localStorage.setItem("token", token);
  return token;
};

export const register = async (username, email, password) => {
  const response = await axios.post("http://127.0.0.1:5000/users/register", { username, email, password });
  return response.data;
};

export const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};
