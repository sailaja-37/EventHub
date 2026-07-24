import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import {
  getEventById,
  updateEvent,
} from "../services/eventService";

import "../assets/styles/editEvent.css";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    capacity: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await getEventById(id);

        setFormData({
          title: res.data.title,
          description: res.data.description,
          date: res.data.date,
          time: res.data.time,
          venue: res.data.venue,
          capacity: res.data.capacity,
        });
      } catch (error) {
        alert("Failed to load event");
      }
    };

    loadEvent();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await updateEvent(id, formData);

      alert(res.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="edit-event-container">
        <div className="edit-event-card">
          <h2>Edit Event</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="venue"
              placeholder="Venue"
              value={formData.venue}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="capacity"
              placeholder="Maximum Participants"
              value={formData.capacity}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditEvent;