const adminOnly = (req, res, next) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access Denied. Admin Only",
    });
  }

  next();
};

const organizerOnly = (req, res, next) => {

  if (req.user.role !== "organizer") {
    return res.status(403).json({
      message: "Access Denied. Organizer Only",
    });
  }

  next();
};

module.exports = {
  adminOnly,
  organizerOnly,
};