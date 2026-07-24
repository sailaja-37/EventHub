import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  FaCalendarCheck,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import {
  getPendingEvents,
  approveEvent,
  rejectEvent,
} from "../services/adminService";

import "../assets/styles/dashboard.css";

function AdminDashboard() {
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    try {
      const res = await getPendingEvents();
      setEvents(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleApprove = async (id) => {
    try {
      const res = await approveEvent(id);

      alert(res.data.message);

      loadEvents();
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await rejectEvent(id);

      alert(res.data.message);

      loadEvents();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        <div className="my-events admin-page">

          <h2>Pending Event Requests</h2>

          {events.length === 0 ? (
            <p>No Pending Events</p>
          ) : (
            events.map((event) => (
              <div
                className="dashboard-event-card"
                key={event._id}
              >

                <h3 className="admin-title">
                  <FaCalendarCheck className="title-icon" />
                  {event.title}
                </h3>

                <div className="admin-info">

                  <div className="admin-info-item">
                    <FaCalendarAlt className="info-icon" />

                    <span>
                      {new Date(event.date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="admin-info-item">
                    <FaMapMarkerAlt className="info-icon" />

                    <span>{event.venue}</span>
                  </div>

                </div>

                <hr className="admin-divider" />

                <div className="action-buttons">

                  <button
                    className="approve-btn"
                    onClick={() => handleApprove(event._id)}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => handleReject(event._id)}
                  >
                    Reject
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

export default AdminDashboard;