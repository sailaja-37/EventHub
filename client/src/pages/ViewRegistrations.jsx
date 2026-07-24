import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { getEventById } from "../services/eventService";
import { getEventRegistrations } from "../services/registrationService";

import "../assets/styles/viewRegistrations.css";

function ViewRegistrations() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const eventRes = await getEventById(eventId);
      setEvent(eventRes.data);

      const regRes = await getEventRegistrations(eventId);
      setRegistrations(regRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!event) {
    return (
      <>
        <Navbar />
        <h2 className="loading">Loading...</h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="registrations-container">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <h1>{event.title}</h1>

        <div className="event-summary">
          <p>
            <strong>Capacity:</strong> {event.capacity}
          </p>

          <p>
            <strong>Registered:</strong> {event.registeredCount}
          </p>

          <p>
            <strong>Seats Left:</strong> {event.seatsLeft}
          </p>
        </div>

        <h2>Registrations</h2>

        {registrations.length === 0 ? (
          <p>No registrations yet.</p>
        ) : (
          registrations.map((registration) => (
            <div
              className="registration-card"
              key={registration._id}
            >
              <h3>{registration.user.name}</h3>

              <p>{registration.user.email}</p>

              <p>
                Registered On:{" "}
                {new Date(
                  registration.createdAt
                ).toLocaleDateString("en-GB")}
              </p>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ViewRegistrations;