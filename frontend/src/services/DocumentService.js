import axios from "axios";
import { getAuthHeader } from "./AuthService";

const API_URL = "http://127.0.0.1:5000/documents";

export const getAllDocuments = async (category = null) => {
  const url = category ? `${API_URL}/documents?category=${category}` : `${API_URL}/documents`;
  const response = await axios.get(url, { headers: getAuthHeader() });
  return response.data;
};

export const getDocument = async (id) => {
  const response = await axios.get(`${API_URL}/documents/${id}`, { headers: getAuthHeader() });
  return response.data;
};

export const deleteDocument = async (id) => {
  const response = await axios.delete(`${API_URL}/documents/delete_document/${id}`, { headers: getAuthHeader() });
  return response.data;
};
