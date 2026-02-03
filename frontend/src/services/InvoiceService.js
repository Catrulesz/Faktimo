import axios from "axios";
import { getAuthHeader } from "./AuthService";

const API_URL = "http://127.0.0.1:5000/invoices";

export const getAllInvoices = async () => {
  const response = await axios.get(`${API_URL}/get_all_invoices`, { headers: getAuthHeader() });
  return response.data;
};

export const getInvoice = async (id) => {
  const response = await axios.get(`${API_URL}/get_invoice/${id}`, { headers: getAuthHeader() });
  return response.data;
};

export const addInvoice = async (invoiceData) => {
  const response = await axios.post(`${API_URL}/add_invoice`, invoiceData, { headers: getAuthHeader() });
  return response.data;
};

export const updateInvoice = async (id, invoiceData) => {
  const response = await axios.put(`${API_URL}/update_invoice/${id}`, invoiceData, { headers: getAuthHeader() });
  return response.data;
};

export const deleteInvoice = async (id) => {
  const response = await axios.delete(`${API_URL}/delete_invoice/${id}`, { headers: getAuthHeader() });
  return response.data;
};
