import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();

  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">EventHub</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user?.role === "user" && (
          <>
            <Link to="/my-registrations">My Registrations</Link>
            <Link to="/profile">Profile</Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

      {user?.role === "organizer" && (
  <>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/profile">Profile</Link>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </>
)}

{user?.role === "admin" && (
  <>
    <Link to="/admin-dashboard">Dashboard</Link>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  </>
)} 
      </div>
    </nav>
  );
}

export default Navbar;