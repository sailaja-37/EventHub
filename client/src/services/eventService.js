import axios from "axios";
import { getToken } from "../utils/auth";

const API = "http://localhost:5000/api/events";

// Create Event
export const createEvent = (data) => {
  return axios.post(API, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// Get Organizer Events
export const getMyEvents = (id) => {
  return axios.get(`${API}/organizer/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// Delete Event
export const deleteEvent = (id) => {
  return axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// Get Approved Events (Public)
export const getApprovedEvents = () => {
  return axios.get(`${API}/approved`);
};

// Get Event By Id (Public)
export const getEventById = (id) => {
  return axios.get(`${API}/${id}`);
};

// Update Event
export const updateEvent = (id, data) => {
  return axios.put(`${API}/${id}`, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};