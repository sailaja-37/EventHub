const express = require("express");

const router = express.Router();

const {
  createEvent,
  getMyEvents,
  deleteEvent,
  updateEvent,
  getApprovedEvents,
  getEventById,
} = require("../controllers/eventController");

const verifyToken = require("../middleware/verifyToken");
const { organizerOnly } = require("../middleware/roleMiddleware");

// Create Event (Organizer Only)
router.post(
  "/",
  verifyToken,
  organizerOnly,
  createEvent
);

// Get Approved Events (Public)
router.get("/approved", getApprovedEvents);

// Get Organizer Events (Organizer Only)
router.get(
  "/organizer/:organizer",
  verifyToken,
  organizerOnly,
  getMyEvents
);

// Get Event By Id (Public)
router.get("/:id", getEventById);

// Update Event (Organizer Only)
router.put(
  "/:id",
  verifyToken,
  organizerOnly,
  updateEvent
);

// Delete Event (Organizer Only)
router.delete(
  "/:id",
  verifyToken,
  organizerOnly,
  deleteEvent
);

module.exports = router;