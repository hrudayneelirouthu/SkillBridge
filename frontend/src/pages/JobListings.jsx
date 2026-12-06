
import { useEffect, useState } from "react";
import axios from "axios";

function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");

  const fetchJobs = async (search = "") => {
    try {
      setLoading(true);

      let url = "http://localhost:5000/api/jobs";

      if (search.trim()) {
        url += `/search?keyword=${encodeURIComponent(search)}`;
      }

      const response = await axios.get(url);
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.log("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(keyword);
  };

  const handleApply = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before applying!");
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:5000/api/applications/${selectedJob._id}`,
        { coverLetter },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message || "Application submitted successfully!");
      setSelectedJob(null);
      setCoverLetter("");
    } catch (error) {
      alert(
        error.response?.data?.message || "Application failed!"
      );
    }
  };

  return (
    <section style={{ padding: "40px" }}>
      <h2 style={{ color: "#1e40af", fontSize: "28px" }}>
        Explore Available Jobs
      </h2>

      <p>Find your next career opportunity.</p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search job title, company or location"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ padding: "12px", width: "300px" }}
        />

        <button type="submit" style={{ padding: "12px" }}>
          Search Jobs
        </button>

        <button
          type="button"
          onClick={() => {
            setKeyword("");
            fetchJobs();
          }}
          style={{ padding: "12px", marginLeft: "10px" }}
        >
          Show All
        </button>
      </form>

      {loading ? (
        <h3>Loading jobs...</h3>
      ) : jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        <div>
          <h3>Total Jobs: {jobs.length}</h3>

          {jobs.map((job) => (
            <div
              key={job._id}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                marginTop: "15px",
                borderRadius: "10px"
              }}
            >
              <h2 style={{ color: "#1e40af" }}>
                {job.title}
              </h2>

              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <p>Job Type: {job.jobType}</p>
              <p>Salary: {job.salary}</p>
              <p>{job.description}</p>
              <strong>Skills: {job.skills?.join(", ")}</strong>

              <br /><br />

              <button onClick={() => setSelectedJob(job)}>
                Apply Now
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedJob && (
        <div style={{
          marginTop: "25px",
          padding: "20px",
          border: "2px solid #1e40af",
          borderRadius: "10px"
        }}>
          <h2>Apply for {selectedJob.title}</h2>

          <textarea
            placeholder="Write your cover letter..."
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            rows="5"
            style={{ width: "100%", padding: "12px" }}
          />

          <br /><br />

          <button onClick={handleApply}>
            Submit Application
          </button>

          <button
            onClick={() => {
              setSelectedJob(null);
              setCoverLetter("");
            }}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </div>
      )}
    </section>
  );
}

export default JobListings;
