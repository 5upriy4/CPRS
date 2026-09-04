import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page page-home">
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Community Problem Reporting</p>
          <h1>Report Civic Issues. Track Status. Stay empowered.</h1>
          <p className="hero-copy">
            Share road damage, garbage, water leaks, and streetlight problems with your local
            administration. Get updates, monitor progress, and make your neighborhood safer.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/register">
              Create Account
            </Link>
            <Link className="btn btn-secondary" to="/login">
              Login Now
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="feature-card">
            <h3>Fast Reporting</h3>
            <p>Submit issues with photos and precise location details.</p>
          </div>
          <div className="feature-card feature-card-alt">
            <h3>Status Tracking</h3>
            <p>View complaint updates from registration to resolution.</p>
          </div>
        </div>
      </section>

      <section className="feature-section">
        <h2>How it works</h2>
        <div className="feature-grid">
          <div className="feature-tile">
            <h3>Register</h3>
            <p>Create an account with your name and email to start reporting.</p>
          </div>
          <div className="feature-tile">
            <h3>Login</h3>
            <p>Access the dashboard to manage reports and view complaint status.</p>
          </div>
          <div className="feature-tile">
            <h3>Report Issue</h3>
            <p>Select category, location, and upload a photo to file a complaint.</p>
          </div>
          <div className="feature-tile">
            <h3>Track Progress</h3>
            <p>See complaint details and current status in a clean interface.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

