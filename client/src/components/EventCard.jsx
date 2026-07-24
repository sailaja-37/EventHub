import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

function EventCard({ event, banner }) {
  const navigate = useNavigate();

  return (
    <div className="event-card">
      <div className="event-image">
        <img
          src={banner}
          alt={event.title}
        />
      </div>

      <div className="event-content">
        <h3>{event.title}</h3>

        <div className="event-meta">
          <FaMapMarkerAlt className="icon" />
          <span>{event.venue}</span>
        </div>

        <div className="event-meta">
          <FaCalendarAlt className="icon" />
          <span>
            {new Date(event.date).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        <button
          className="details-btn"
          onClick={() => navigate(`/event/${event._id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default EventCard;