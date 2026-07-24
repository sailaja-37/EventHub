const express = require("express");

const {
  registerEvent,
  getUserRegistrations,
  getEventRegistrations,
} = require("../controllers/registrationController");

const verifyToken = require("../middleware/verifyToken");
const { organizerOnly } = require("../middleware/roleMiddleware");

const router = express.Router();

// Register for an Event (Logged-in User)
router.post(
  "/",
  verifyToken,
  registerEvent
);

// Get all Registrations of a User (Logged-in User)
router.get(
  "/user/:userId",
  verifyToken,
  getUserRegistrations
);

// Get all Registrations for a Specific Event (Organizer Only)
router.get(
  "/event/:eventId",
  verifyToken,
  organizerOnly,
  getEventRegistrations
);

module.exports = router;