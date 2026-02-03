import axios from "axios";
import { getAuthHeader } from "./AuthService";

const API_URL = "http://127.0.0.1:5000/clients";

export const getAllClients = async () => {
  const response = await axios.get(`${API_URL}/get_all_clients`, { headers: getAuthHeader() });
  return response.data;
};

export const addClient = async (clientData) => {
  const response = await axios.post(`${API_URL}/add_client`, clientData, { headers: getAuthHeader() });
  return response.data;
};

export const updateClient = async (id, clientData) => {
  const response = await axios.put(`${API_URL}/update_client/${id}`, clientData, { headers: getAuthHeader() });
  return response.data;
};

export const deleteClient = async (id) => {
  const response = await axios.delete(`${API_URL}/delete_client/${id}`, { headers: getAuthHeader() });
  return response.data;
};
