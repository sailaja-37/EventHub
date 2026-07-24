import { useEffect } from "react";
import QRCode from "react-qr-code";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaTimes,
  FaQrcode,
  FaPrint,
} from "react-icons/fa";

import { getUser } from "../utils/auth";
import eventBanner from "../assets/images/banner2.png";
import "../assets/styles/ticketModal.css";

function TicketModal({ registration, onClose }) {
  const user = getUser();

  const ticketId = `EVH-${registration._id
    .slice(0, 8)
    .toUpperCase()}`;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  const printTicket = () => {
    window.print();
  };

  return (
    <div className="ticket-overlay" onClick={onClose}>
      <div
        className="ticket-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        {/* Header */}
        <div className="ticket-header">
          <h2>EVENTHUB</h2>
        </div>

        {/* Banner */}
        <img
          src={eventBanner}
          alt={registration.event.title}
          className="ticket-banner"
        />

        {/* Ticket Body */}
        <div className="ticket-body">

          {/* Left */}
          <div className="ticket-left">

            <h1>{registration.event.title}</h1>

            <div className="ticket-item">
              <FaMapMarkerAlt className="ticket-icon" />
              <span>{registration.event.venue}</span>
            </div>

            <div className="ticket-item">
              <FaCalendarAlt className="ticket-icon" />
              <span>
                {new Date(registration.event.date).toLocaleDateString(
                  "en-GB",
                  {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </span>
            </div>

            <div className="ticket-item">
              <FaClock className="ticket-icon" />
              <span>{registration.event.time}</span>
            </div>

            <div className="ticket-info-grid">
              <div className="ticket-user">
                <strong>Attendee</strong>
                <p>{user.name}</p>
              </div>

              <div className="ticket-user">
                <strong>Ticket ID</strong>
                <p>{ticketId}</p>
              </div>
            </div>

          </div>

          {/* Divider */}
          <div className="ticket-divider"></div>

          {/* Right */}
          <div className="ticket-right">

            <div className="qr-box">
              <QRCode
                value={registration._id}
                size={160}
              />
            </div>

            <div className="scan-text">
              <FaQrcode />
              <span>Scan at Entry</span>
            </div>

            <button
              className="print-btn"
              onClick={printTicket}
            >
              <FaPrint />
              <span>Print Ticket</span>
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default TicketModal;