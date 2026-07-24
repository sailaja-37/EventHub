const Registration = require("../models/Registration");
const Event = require("../models/Event");

exports.registerEvent = async (req, res) => {
  try {
    const { userId, eventId } = req.body;

    // Validate required fields
    if (!userId || !eventId) {
      return res.status(400).json({
        message: "User ID and Event ID are required",
      });
    }

    // Check event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // Already registered?
    const existingRegistration = await Registration.findOne({
      user: userId,
      event: eventId,
    });

    if (existingRegistration) {
      return res.status(400).json({
        message: "You have already registered for this event.",
      });
    }

    // Check capacity
    const registeredCount = await Registration.countDocuments({
      event: eventId,
    });

    if (registeredCount >= event.capacity) {
      return res.status(400).json({
        message: "Event is full.",
      });
    }

    // Register
    const registration = await Registration.create({
      user: userId,
      event: eventId,
    });

    res.status(201).json({
      message: "Registration successful",
      registration,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getUserRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      user: req.params.userId,
    }).populate("event");

    res.status(200).json(registrations);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      event: req.params.eventId,
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(registrations);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};