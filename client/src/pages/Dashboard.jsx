import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import {
  createEvent,
  getMyEvents,
  deleteEvent,
} from "../services/eventService";

import "../assets/styles/dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    capacity: "",
  });

  const [events, setEvents] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const loadEvents = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await getMyEvents(user._id);

      setEvents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const eventData = {
        ...formData,
        organizer: user._id,
      };

      const res = await createEvent(eventData);

      alert(res.data.message);

      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        venue: "",
        capacity: "",
      });

      loadEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteEvent(id);

      alert(res.data.message);

      loadEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        {/* Create Event */}

        <div className="create-event">
          <h2>Create Event</h2>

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
              Create Event
            </button>
          </form>
        </div>

        {/* My Events */}

        <div className="my-events">
          <h2>My Events</h2>

          {events.length === 0 ? (
            <p>No events created yet.</p>
          ) : (
            events.map((event) => (
              <div
                className="dashboard-event-card"
                key={event._id}
              >
                <div className="event-header">
                  <h3>{event.title}</h3>

                  <span
                    className={`status-badge ${event.status.toLowerCase()}`}
                  >
                    {event.status}
                  </span>
                </div>

                <div className="event-info">

                  {/* Left Top */}
                  <div className="event-info-item">
                    <FaCalendarAlt className="info-icon" />

                    <span>
                      {new Date(event.date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Right Top */}
                  <div className="event-info-item">
                    <FaUsers className="info-icon" />

                    <span>Capacity: {event.capacity}</span>
                  </div>

                  {/* Left Bottom */}
                  <div className="event-info-item">
                    <FaClock className="info-icon" />

                    <span>{event.time}</span>
                  </div>

                  {/* Right Bottom */}
                  <div className="event-info-item">
                    <FaMapMarkerAlt className="info-icon" />

                    <span>{event.venue}</span>
                  </div>

                </div>

                <div className="dashboard-buttons">

                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(`/view-registrations/${event._id}`)
                    }
                  >
                    View Registrations
                  </button>

                  <button
                    className="edit-btn"
                    disabled={event.status === "Approved"}
                    onClick={() =>
                      navigate(`/edit-event/${event._id}`)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(event._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </>
  );
}

export default Dashboard;