import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendarAlt, FaClock } from "react-icons/fa";

import Navbar from "../components/Navbar";
import TicketModal from "../components/TicketModal";
import { getUser } from "../utils/auth";
import { getUserRegistrations } from "../services/registrationService";

import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";

import "../assets/styles/myRegistrations.css";

const banners = [banner1, banner2, banner3];

// Returns the same banner for the same event every time
const getBanner = (id) => {
  let sum = 0;

  for (let ch of id) {
    sum += ch.charCodeAt(0);
  }

  return banners[sum % banners.length];
};

function MyRegistrations() {
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [showTicket, setShowTicket] = useState(false);
  const [selectedRegistration, setSelectedRegistration] = useState(null);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    const user = getUser();

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const res = await getUserRegistrations(user._id);
      setRegistrations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const openTicket = (registration) => {
    setSelectedRegistration(registration);
    setShowTicket(true);
  };

  const closeTicket = () => {
    setShowTicket(false);
    setSelectedRegistration(null);
  };

  return (
    <>
      <Navbar />

      <div className="registrations-container">
        <h2>My Registrations</h2>

        {registrations.length === 0 ? (
          <div className="no-events">
            <h3>No Registrations Yet</h3>

            <p>You haven't registered for any events yet.</p>

            <button
              className="details-btn"
              onClick={() => navigate("/")}
            >
              Browse Events
            </button>
          </div>
        ) : (
          <div className="registrations-grid">
            {registrations
              .filter((registration) => registration.event)
              .map((registration) => (
                <div
                  key={registration._id}
                  className="registration-card"
                >
                  <img
                    src={getBanner(registration.event._id)}
                    alt={registration.event.title}
                  />

                  <div className="registration-content">
                    <h3>{registration.event.title}</h3>

                    <div className="registration-info">
                      <FaMapMarkerAlt className="icon" />
                      <span>{registration.event.venue}</span>
                    </div>

                    <div className="registration-info">
                      <FaCalendarAlt className="icon" />
                      <span>
                        {new Date(
                          registration.event.date
                        ).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="registration-info">
                      <FaClock className="icon" />
                      <span>{registration.event.time}</span>
                    </div>

                    <button
                      className="details-btn"
                      onClick={() => openTicket(registration)}
                    >
                      View Ticket
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {showTicket && (
        <TicketModal
          registration={selectedRegistration}
          onClose={closeTicket}
        />
      )}
    </>
  );
}

export default MyRegistrations;