import Navbar from "../components/Navbar";
import { getUser } from "../utils/auth";
import "../assets/styles/profile.css";

function Profile() {
  const user = getUser();

  return (
    <>
      <Navbar />

      <div className="profile-container">
        <div className="profile-card">

          <div className="profile-avatar">
            👤
          </div>

          <h2>My Profile</h2>

          <div className="profile-info">
            <label>Name</label>
            <p>{user?.name}</p>
          </div>

          <div className="profile-info">
            <label>Email</label>
            <p>{user?.email}</p>
          </div>

          <div className="profile-info">
            <label>Role</label>
            <p>{user?.role}</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Profile;