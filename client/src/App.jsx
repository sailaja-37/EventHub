import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import MyRegistrations from "./pages/MyRegistrations";
import ViewRegistrations from "./pages/ViewRegistrations";
import AdminDashboard from "./pages/AdminDashboard";
import EventDetails from "./pages/EventDetails";
import EditEvent from "./pages/EditEvent";

import ProtectedRoute from "./components/ProtectedRoute";
import OrganizerRoute from "./components/OrganizerRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/event/:id" element={<EventDetails />} />

        {/* Protected Routes (Any Logged-in User) */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-registrations"
          element={
            <ProtectedRoute>
              <MyRegistrations />
            </ProtectedRoute>
          }
        />

        {/* Organizer Routes */}
        <Route
          path="/dashboard"
          element={
            <OrganizerRoute>
              <Dashboard />
            </OrganizerRoute>
          }
        />

        <Route
          path="/view-registrations/:eventId"
          element={
            <OrganizerRoute>
              <ViewRegistrations />
            </OrganizerRoute>
          }
        />

        <Route
          path="/edit-event/:id"
          element={
            <OrganizerRoute>
              <EditEvent />
            </OrganizerRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;