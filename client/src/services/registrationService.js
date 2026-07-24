import axios from "axios";
import { getToken } from "../utils/auth";

const API = "http://localhost:5000/api/registrations";

// Register for an event
export const registerEvent = (data) => {
  return axios.post(API, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// Get all registrations of a user
export const getUserRegistrations = (userId) => {
  return axios.get(`${API}/user/${userId}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// Get all registrations for a specific event (Organizer)
export const getEventRegistrations = (eventId) => {
  return axios.get(`${API}/event/${eventId}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};