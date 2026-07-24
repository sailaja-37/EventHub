import { Navigate } from "react-router-dom";

function OrganizerRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "organizer") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default OrganizerRoute;