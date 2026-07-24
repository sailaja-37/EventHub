const express = require("express");

const router = express.Router();

const {
  getPendingEvents,
  approveEvent,
  rejectEvent,
} = require("../controllers/adminController");

const verifyToken = require("../middleware/verifyToken");
const { adminOnly } = require("../middleware/roleMiddleware");

// Get Pending Events
router.get(
  "/pending-events",
  verifyToken,
  adminOnly,
  getPendingEvents
);

// Approve Event
router.put(
  "/approve/:id",
  verifyToken,
  adminOnly,
  approveEvent
);

// Reject Event
router.put(
  "/reject/:id",
  verifyToken,
  adminOnly,
  rejectEvent
);

module.exports = router;