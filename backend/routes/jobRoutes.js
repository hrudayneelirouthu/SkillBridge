
const express = require("express");
const router = express.Router();

const Job = require("../models/job");
const Application = require("../models/Application");

const authMiddleware = require("../middleware/authMiddleware");
const recruiterMiddleware = require("../middleware/recruiterMiddleware");

// Escape special regex characters
const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// ======================================
// RECRUITER POST JOB API
// ======================================

router.post(
  "/",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      const {
        title,
        company,
        location,
        jobType,
        salary,
        description,
        skills
      } = req.body;

      if (
        !title?.trim() ||
        !company?.trim() ||
        !location?.trim() ||
        !description?.trim()
      ) {
        return res.status(400).json({
          message: "Please fill all required fields"
        });
      }

      // Check duplicate active job
      const existingJob = await Job.findOne({
        recruiter: req.user.id,
        status: "Active",
        title: {
          $regex: `^${escapeRegex(title.trim())}$`,
          $options: "i"
        },
        company: {
          $regex: `^${escapeRegex(company.trim())}$`,
          $options: "i"
        },
        location: {
          $regex: `^${escapeRegex(location.trim())}$`,
          $options: "i"
        }
      });

      if (existingJob) {
        return res.status(409).json({
          message: "You have already posted this job!"
        });
      }

      const newJob = new Job({
        title: title.trim(),
        company: company.trim(),
        location: location.trim(),
        jobType,
        salary,
        description: description.trim(),
        skills,
        recruiter: req.user.id
      });

      await newJob.save();

      return res.status(201).json({
        message: "Job posted successfully!",
        job: newJob
      });

    } catch (error) {
      return res.status(500).json({
        message: "Failed to post job",
        error: error.message
      });
    }
  }
);

// ======================================
// DELETE JOB API - RECRUITER ONLY
// ======================================

router.delete(
  "/:jobId",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      const job = await Job.findOne({
        _id: req.params.jobId,
        recruiter: req.user.id
      });

      if (!job) {
        return res.status(404).json({
          message: "Job not found or access denied"
        });
      }

      // Check existing applications
      const applicationCount = await Application.countDocuments({
        job: job._id
      });

      if (applicationCount > 0) {
        return res.status(400).json({
          message: "Cannot delete this job because applications already exist"
        });
      }

      await Job.deleteOne({
        _id: job._id
      });

      return res.status(200).json({
        message: "Job deleted successfully!"
      });

    } catch (error) {
      return res.status(500).json({
        message: "Failed to delete job",
        error: error.message
      });
    }
  }
);

// ======================================
// GET ALL ACTIVE JOBS
// ======================================

router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find({
      status: "Active"
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Jobs fetched successfully!",
      totalJobs: jobs.length,
      jobs
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message
    });
  }
});

// ======================================
// SEARCH JOBS API
// ======================================


// SEARCH JOBS API
router.get("/search", async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        message: "Please enter a search keyword"
      });
    }

    const searchKeyword = escapeRegex(keyword.trim());

    const jobs = await Job.find({
      status: "Active",
      $or: [
        { title: { $regex: searchKeyword, $options: "i" } },
        { company: { $regex: searchKeyword, $options: "i" } },
        { location: { $regex: searchKeyword, $options: "i" } },
        { skills: { $regex: searchKeyword, $options: "i" } },
        { description: { $regex: searchKeyword, $options: "i" } }
      ]
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Search completed successfully!",
      totalJobs: jobs.length,
      jobs
    });

  } catch (error) {
    return res.status(500).json({
      message: "Job search failed",
      error: error.message
    });
  }
});

// ======================================
// GET RECRUITER'S OWN POSTED JOBS
// ======================================

router.get(
  "/my-jobs",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      const jobs = await Job.find({
        recruiter: req.user.id
      }).sort({ createdAt: -1 });

      return res.status(200).json({
        message: "Your posted jobs fetched successfully!",
        totalJobs: jobs.length,
        jobs
      });

    } catch (error) {
      return res.status(500).json({
        message: "Failed to fetch your posted jobs",
        error: error.message
      });
    }
  }
);

// ======================================
// UPDATE JOB API - RECRUITER ONLY
// ======================================

router.put(
  "/:jobId",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      const {
        title,
        company,
        location,
        jobType,
        salary,
        description,
        skills
      } = req.body;

      const job = await Job.findOne({
        _id: req.params.jobId,
        recruiter: req.user.id
      });

      if (!job) {
        return res.status(404).json({
          message: "Job not found or access denied"
        });
      }

      if (title !== undefined) {
        if (!title.trim()) {
          return res.status(400).json({
            message: "Job title cannot be empty"
          });
        }
        job.title = title.trim();
      }

      if (company !== undefined) {
        if (!company.trim()) {
          return res.status(400).json({
            message: "Company cannot be empty"
          });
        }
        job.company = company.trim();
      }

      if (location !== undefined) {
        if (!location.trim()) {
          return res.status(400).json({
            message: "Location cannot be empty"
          });
        }
        job.location = location.trim();
      }

      if (jobType !== undefined) job.jobType = jobType;
      if (salary !== undefined) job.salary = salary;
      if (description !== undefined) job.description = description;
      if (skills !== undefined) job.skills = skills;

      await job.save();

      return res.status(200).json({
        message: "Job updated successfully!",
        job
      });

    } catch (error) {
      return res.status(500).json({
        message: "Failed to update job",
        error: error.message
      });
    }
  }
);

// ======================================
// CLOSE / REOPEN JOB API
// ======================================

router.patch(
  "/:jobId/status",
  authMiddleware,
  recruiterMiddleware,
  async (req, res) => {
    try {
      const { status } = req.body;

      if (!["Active", "closed"].includes(status)) {
        return res.status(400).json({
          message: "Status must be Active or closed"
        });
      }

      const job = await Job.findOne({
        _id: req.params.jobId,
        recruiter: req.user.id
      });

      if (!job) {
        return res.status(404).json({
          message: "Job not found or access denied"
        });
      }

      job.status = status;

      await job.save();

      return res.status(200).json({
        message: `Job ${status === "Active" ? "reopened" : "closed"} successfully!`,
        job
      });

    } catch (error) {
      return res.status(500).json({
        message: "Failed to update job status",
        error: error.message
      });
    }
  }
);


module.exports = router;
