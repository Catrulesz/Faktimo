import axios from "axios";
import { getAuthHeader } from "./AuthService";

const API_URL = "http://127.0.0.1:5000/reports";

export const getAllReports = async () => {
  const response = await axios.get(`${API_URL}/get_all_reports`, { headers: getAuthHeader() });
  return response.data;
};

export const getReport = async (id) => {
  const response = await axios.get(`${API_URL}/get_report/${id}`, { headers: getAuthHeader() });
  return response.data;
};

export const generateReport = async (data) => {
  const response = await axios.post(`${API_URL}/generate_report`, data, { headers: getAuthHeader() });
  return response.data;
};

export const deleteReport = async (id) => {
  const response = await axios.delete(`${API_URL}/delete_report/${id}`, { headers: getAuthHeader() });
  return response.data;
};
