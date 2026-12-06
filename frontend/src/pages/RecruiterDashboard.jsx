
import { useEffect, useState } from "react";
import axios from "axios";

function RecruiterDashboard() {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "",
    salary: "",
    description: "",
    skills: ""
  });

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  // FETCH APPLICATIONS
  const fetchApplications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/applications/recruiter/applications",
        { headers }
      );
      setApplications(response.data.applications || []);
    } catch (error) {
      console.log("Error fetching applicants:", error);
    }
  };

  // FETCH RECRUITER JOBS
  const fetchJobs = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/jobs/my-jobs",
        { headers }
      );
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.log("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    const loadDashboard = async () => {
      await Promise.all([fetchApplications(), fetchJobs()]);
      setLoading(false);
    };
    loadDashboard();
  }, []);

  // UPDATE APPLICATION STATUS
  const updateStatus = async (applicationId, status) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/applications/recruiter/applications/${applicationId}/status`,
        { status },
        { headers }
      );

      alert("Application status updated!");
      fetchApplications();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  // CLOSE OR REOPEN JOB
  const updateJobStatus = async (jobId, status) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/jobs/${jobId}/status`,
        { status },
        { headers }
      );

      alert("Job status updated!");
      fetchJobs();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update job");
    }
  };

  // DELETE JOB
  const deleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/jobs/${jobId}`,
        { headers }
      );

      alert("Job deleted successfully!");
      fetchJobs();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete job");
    }
  };

  // OPEN EDIT FORM
  const startEditing = (job) => {
    setEditingJob(job);

    setEditForm({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      jobType: job.jobType || "",
      salary: job.salary || "",
      description: job.description || "",
      skills: job.skills?.join(", ") || ""
    });
  };

  // HANDLE FORM INPUTS
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // SAVE EDITED JOB
  const saveJob = async (e) => {
    e.preventDefault();

    try {
      const updatedData = {
        ...editForm,
        skills: editForm.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== "")
      };

      const response = await axios.patch(
        `http://localhost:5000/api/jobs/${editingJob._id}`,
        updatedData,
        { headers }
      );

      alert(response.data.message || "Job updated successfully!");

      setEditingJob(null);
      fetchJobs();

    } catch (error) {
      alert(error.response?.data?.message || "Failed to update job");
    }
  };

  if (loading) {
    return <h2>Loading Recruiter Dashboard...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>

      <h1>Recruiter Dashboard</h1>

      {/* JOB MANAGEMENT */}
      <hr />
      <h2>My Posted Jobs ({jobs.length})</h2>

      {jobs.length === 0 ? (
        <p>You haven't posted any jobs yet.</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job._id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "10px"
            }}
          >
            <h2>{job.title}</h2>
            <p>Company: {job.company}</p>
            <p>Location: {job.location}</p>
            <p>Salary: {job.salary}</p>
            <p>Status: <strong>{job.status}</strong></p>

            <button onClick={() => startEditing(job)}>
              Edit Job
            </button>

            {job.status === "Active" ? (
              <button onClick={() => updateJobStatus(job._id, "Closed")}>
                Close Job
              </button>
            ) : (
              <button onClick={() => updateJobStatus(job._id, "Active")}>
                Reopen Job
              </button>
            )}

            <button onClick={() => deleteJob(job._id)}>
              Delete Job
            </button>

            {/* EDIT FORM */}
            {editingJob?._id === job._id && (
              <form
                onSubmit={saveJob}
                style={{
                  marginTop: "20px",
                  padding: "20px",
                  background: "#f1f5f9",
                  borderRadius: "10px"
                }}
              >
                <h3>Edit Job Details</h3>

                <input
                  name="title"
                  placeholder="Job Title"
                  value={editForm.title}
                  onChange={handleEditChange}
                  required
                />

                <br /><br />

                <input
                  name="company"
                  placeholder="Company"
                  value={editForm.company}
                  onChange={handleEditChange}
                  required
                />

                <br /><br />

                <input
                  name="location"
                  placeholder="Location"
                  value={editForm.location}
                  onChange={handleEditChange}
                  required
                />

                <br /><br />

                <input
                  name="jobType"
                  placeholder="Job Type"
                  value={editForm.jobType}
                  onChange={handleEditChange}
                />

                <br /><br />

                <input
                  name="salary"
                  placeholder="Salary"
                  value={editForm.salary}
                  onChange={handleEditChange}
                />

                <br /><br />

                <textarea
                  name="description"
                  placeholder="Job Description"
                  value={editForm.description}
                  onChange={handleEditChange}
                  rows="4"
                  required
                />

                <br /><br />

                <input
                  name="skills"
                  placeholder="Skills separated by commas"
                  value={editForm.skills}
                  onChange={handleEditChange}
                />

                <br /><br />

                <button type="submit">Save Changes</button>

                <button
                  type="button"
                  onClick={() => setEditingJob(null)}
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        ))
      )}

      {/* APPLICATION MANAGEMENT */}
      <hr />
      <h2>Applications Received: {applications.length}</h2>

      {applications.length === 0 ? (
        <p>No applications received yet.</p>
      ) : (
        applications.map((application) => (
          <div
            key={application._id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "10px"
            }}
          >
            <h2>{application.student?.name}</h2>
            <p>Email: {application.student?.email}</p>
            <p>Job: {application.job?.title}</p>
            <p>Company: {application.job?.company}</p>
            <p>Current Status: <strong>{application.status}</strong></p>

            <button onClick={() => updateStatus(application._id, "Under Review")}>
              Under Review
            </button>

            <button onClick={() => updateStatus(application._id, "Shortlisted")}>
              Shortlist
            </button>

            <button onClick={() => updateStatus(application._id, "Rejected")}>
              Reject
            </button>
          </div>
        ))
      )}

    </div>
  );
}

export default RecruiterDashboard;
