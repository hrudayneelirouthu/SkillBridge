
const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const Job = require("../models/job");

const authMiddleware = require("../middleware/authMiddleware");
const recruiterMiddleware = require("../middleware/recruiterMiddleware");

// STUDENT APPLY FOR JOB
router.post("/:jobId", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        message: "Only students can apply for jobs"
      });
    }

    const { jobId } = req.params;
    const { coverLetter } = req.body;

    const job = await Job.findOne({
      _id: jobId,
      status: "Active"
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or no longer active"
      });
    }

    const existingApplication = await Application.findOne({
      student: req.user.id,
      job: jobId
    });

    if (existingApplication) {
      return res.status(409).json({
        message: "You have already applied for this job"
      });
    }

    const application = new Application({
      student: req.user.id,
      job: jobId,
      coverLetter: coverLetter || ""
    });

    await application.save();

    res.status(201).json({
      message: "Job application submitted successfully!",
      application
    });

  } catch (error) {
    res.status(500).json({
      message: "Application failed",
      error: error.message
    });
  }
});

// STUDENT VIEW OWN APPLICATIONS
router.get("/my-applications", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        message: "Only students can view their applications"
      });
    }

    const applications = await Application.find({
      student: req.user.id
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applications fetched successfully!",
      totalApplications: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
      error: error.message
    });
  }
});

// RECRUITER VIEW ALL APPLICANTS
router.get(
  "/recruiter/applications",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      // Find jobs posted by this recruiter
      const jobs = await Job.find({
        recruiter: req.user.id
      });

      const jobIds = jobs.map(job => job._id);

      // Find applications for those jobs
      const applications = await Application.find({
        job: { $in: jobIds }
      })
        .populate("student", "name email")
        .populate("job", "title company")
        .sort({ createdAt: -1 });

      res.status(200).json({
        message: "Applicants fetched successfully!",
        totalApplicants: applications.length,
        applications
      });

    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch applicants",
        error: error.message
      });
    }
  }
);

// RECRUITER UPDATE APPLICATION STATUS
router.patch(
  "/recruiter/applications/:applicationId/status",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "Under Review",
        "Shortlisted",
        "Rejected"
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid application status"
        });
      }

      const application = await Application.findById(
        req.params.applicationId
      );

      if (!application) {
        return res.status(404).json({
          message: "Application not found"
        });
      }

      // Check whether this job belongs to the recruiter
      const job = await Job.findOne({
        _id: application.job,
        recruiter: req.user.id
      });

      if (!job) {
        return res.status(403).json({
          message: "You cannot update this application"
        });
      }

      application.status = status;
      await application.save();

      res.status(200).json({
        message: "Application status updated successfully!",
        application
      });

    } catch (error) {
      res.status(500).json({
        message: "Failed to update application status",
        error: error.message
      });
    }
  }
);


module.exports = router;
