import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaUsers,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import { getEventById } from "../services/eventService";
import { registerEvent } from "../services/registrationService";
import { getUser } from "../utils/auth";

import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";

import "../assets/styles/eventDetails.css";

const banners = [banner1, banner2, banner3];

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await getEventById(id);
      setEvent(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRegister = async () => {
    const user = getUser();

    if (!user) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    try {
      const res = await registerEvent({
        userId: user._id,
        eventId: event._id,
      });

      alert(res.data.message);
      navigate("/my-registrations");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed.");
    }
  };

  // Returns the same banner for the same event every time
  const getBanner = (id) => {
    let sum = 0;

    for (let ch of id) {
      sum += ch.charCodeAt(0);
    }

    return banners[sum % banners.length];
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

      <div className="details-container">
        <div className="details-banner">
          <img
            src={getBanner(event._id)}
            alt={event.title}
          />
        </div>

        <div className="details-content">
          <h1>{event.title}</h1>

          <p className="description">
            {event.description}
          </p>

          <div className="detail-item">
            <FaMapMarkerAlt className="detail-icon" />
            <span>
              <strong>Venue:</strong> {event.venue}
            </span>
          </div>

          <div className="detail-item">
            <FaCalendarAlt className="detail-icon" />
            <span>
              <strong>Date:</strong>{" "}
              {new Date(event.date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          <div className="detail-item">
            <FaClock className="detail-icon" />
            <span>
              <strong>Time:</strong> {event.time}
            </span>
          </div>

          <div className="detail-item">
            <FaUsers className="detail-icon" />
            <span>
              <strong>Capacity:</strong> {event.capacity}
            </span>
          </div>

          <div className="detail-item">
            <FaUsers className="detail-icon" />
            <span>
              <strong>Registered:</strong> {event.registeredCount ?? 0}
            </span>
          </div>

          <div className="detail-item">
            <FaUsers className="detail-icon" />
            <span>
              <strong>Seats Left:</strong>{" "}
              {event.seatsLeft ?? event.capacity}
            </span>
          </div>

          <button
            className="register-btn"
            onClick={handleRegister}
            disabled={event.seatsLeft === 0}
          >
            {event.seatsLeft === 0 ? "Sold Out" : "Register Now"}
          </button>
        </div>
      </div>
    </>
  );
}

export default EventDetails;