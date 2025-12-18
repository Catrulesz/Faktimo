import axios from "axios";
import { getAuthHeader } from "./AuthService";

const API_URL = "http://127.0.0.1:5000/users";

export const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/get_all_users`, { headers: getAuthHeader() });
  return response.data;
};
