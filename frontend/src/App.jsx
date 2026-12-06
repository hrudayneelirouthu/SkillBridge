
import { useState } from "react";
import "./App.css";
import StudentDashboard from "./pages/StudentDashboard";
import Login from "./pages/Login";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import JobListings from "./pages/JobListings";
import Register from "./pages/Register";

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [showRecruiterDashboard, setShowRecruiterDashboard] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = (user) => {
  setLoggedInUser(user);
  setShowLogin(false);

  if (user.role === "recruiter") {
    setShowRecruiterDashboard(true);
    setShowDashboard(false);
  } else {
    setShowDashboard(true);
    setShowRecruiterDashboard(false);
  }
};

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLoggedInUser(null);
    setShowDashboard(false);
    setShowLogin(false);
  };
  if (showRecruiterDashboard) {
  return (
    <div>
      <div style={{ padding: "20px" }}>
        <span>Welcome, {loggedInUser?.name}</span>

        <button onClick={handleLogout} style={{ marginLeft: "20px" }}>
          Logout
        </button>
      </div>

      <RecruiterDashboard />
    </div>
  );
}

  if (showDashboard) {
    return (
      <div>
        <div style={{ padding: "20px" }}>
          <span>Welcome, {loggedInUser?.name}</span>
          <button onClick={handleLogout} style={{ marginLeft: "20px" }}>
            Logout
          </button>
          <button
            onClick={() => setShowDashboard(false)}
            style={{ marginLeft: "10px" }}
          >
            Back to Home
          </button>
        </div>

        <StudentDashboard />
      </div>
    );
  }
  if (showRegister) {
  return (
    <div>
      <button
        onClick={() => setShowRegister(false)}
        style={{ margin: "20px" }}
      >
        ← Back to Home
      </button>

      <Register
        onRegister={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}
      />
    </div>
  );
}

  if (showLogin) {
    return (
      <div>
        <button
          onClick={() => setShowLogin(false)}
          style={{ margin: "20px" }}
        >
          ← Back to Home
        </button>

        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">
          Skill<span>Bridge</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Find Jobs</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login" onClick={() => setShowLogin(true)}>
            Login
          </button>

          <button
  className="register"
  onClick={() => setShowRegister(true)}
>
  Register
</button>

          <button
            className="login"
            onClick={() => setShowDashboard(true)}
          >
            Student Dashboard
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR CAREER STARTS HERE</p>

          <h1>
            Find Your Dream Job
            <br />
            With <span>SkillBridge</span>
          </h1>

          <p className="description">
            Discover opportunities, develop your skills,
            and connect with companies that match your career goals.
          </p>

          <div className="search-box">
            <input type="text" placeholder="Job title or keyword" />
            <input type="text" placeholder="Location" />
            <button>Search Jobs</button>
          </div>

          <p className="popular">
            Popular: Developer, Designer, Data Analyst
          </p>
        </div>
      </section>

      <section className="categories" id="categories">
        <h2>Explore Popular Categories</h2>
        <p>Find opportunities in your favourite domain.</p>

        <div className="category-grid">
          <div className="category-card">💻 Software Development</div>
          <div className="category-card">📊 Data Analytics</div>
          <div className="category-card">🎨 UI / UX Design</div>
          <div className="category-card">📱 Web Development</div>
        </div>
      </section>

     <div id="jobs">
  <JobListings />
</div>

      <footer id="about">
        <h2>SkillBridge</h2>
        <p>Connecting Talent With Opportunities.</p>
        <p>© 2026 SkillBridge. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
