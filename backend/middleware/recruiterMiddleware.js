
const recruiterMiddleware = (req, res, next) => {
  if (!req.user || req.user.role !== "recruiter") {
    return res.status(403).json({
      message: "Access denied. Only recruiters can post jobs."
    });
  }

  next();
};

module.exports = recruiterMiddleware;
