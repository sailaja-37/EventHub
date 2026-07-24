import axios from "axios";
import { getToken } from "../utils/auth";

const API = "http://localhost:5000/api/admin";

export const getPendingEvents = () => {
  return axios.get(`${API}/pending-events`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

export const approveEvent = (id) => {
  return axios.put(
    `${API}/approve/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );
};

export const rejectEvent = (id) => {
  return axios.put(
    `${API}/reject/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    }
  );
};