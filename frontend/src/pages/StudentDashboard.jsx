
import { useEffect, useState } from "react";
import axios from "axios";

function StudentDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/applications/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setApplications(response.data.applications || []);
      } catch (error) {
        console.log("Error:", error);
        setError(
          error.response?.data?.message ||
          "Unable to load applications. Please login again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Shortlisted":
        return "#16a34a";
      case "Rejected":
        return "#dc2626";
      case "Under Review":
        return "#d97706";
      default:
        return "#2563eb";
    }
  };

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div style={{
      padding: "30px",
      maxWidth: "1000px",
      margin: "auto"
    }}>
      <h1>Student Dashboard</h1>
      <p>Track your job applications and their progress.</p>

      <div style={{
        background: "#eff6ff",
        padding: "20px",
        borderRadius: "10px",
        margin: "20px 0"
      }}>
        <h2>Total Applications: {applications.length}</h2>
      </div>

      <h2>My Applications</h2>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : applications.length === 0 ? (
        <p>You have not applied for any jobs yet.</p>
      ) : (
        applications.map((application) => (
          <div
            key={application._id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "10px",
              background: "white",
              textAlign: "left"
            }}
          >
            <h2>{application.job?.title || "Job unavailable"}</h2>

            <p>
              <strong>Company:</strong>{" "}
              {application.job?.company || "N/A"}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {application.job?.location || "N/A"}
            </p>

            <p>
              <strong>Salary:</strong>{" "}
              {application.job?.salary || "Not specified"}
            </p>

            <p>
              <strong>Applied on:</strong>{" "}
              {application.createdAt
                ? new Date(application.createdAt).toLocaleDateString()
                : "N/A"}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span style={{
                color: getStatusColor(application.status),
                fontWeight: "bold"
              }}>
                {application.status}
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentDashboard;
