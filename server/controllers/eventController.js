const Event = require("../models/Event");
const Registration = require("../models/Registration");

// Create Event
exports.createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      venue,
      date,
      time,
      capacity,
      organizer,
    } = req.body;

    // Validate required fields
    if (
      !title ||
      !description ||
      !venue ||
      !date ||
      !time ||
      !capacity ||
      !organizer
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const event = await Event.create(req.body);

    res.status(201).json({
      message: "Event Created Successfully",
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Organizer Events
exports.getMyEvents = async (req, res) => {
  try {
    const { organizer } = req.params;

    const events = await Event.find({ organizer });

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Event
exports.deleteEvent = async (req, res) => {
  try {
    // Delete all registrations for this event
    await Registration.deleteMany({
      event: req.params.id,
    });

    // Delete the event
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Approved Events
exports.getApprovedEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: "Approved" });

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Event By Id
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    const registeredCount = await Registration.countDocuments({
      event: event._id,
    });

    res.status(200).json({
      ...event.toObject(),
      registeredCount,
      seatsLeft: event.capacity - registeredCount,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Event
exports.updateEvent = async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event Updated Successfully",
      event: updatedEvent,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};