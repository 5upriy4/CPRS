import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ComplaintCard from "../components/ComplaintCard";
import API from "../services/api";

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await API.get("/complaints");
        setComplaints(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  return (
    <div className="page page-dashboard">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Complaint Overview</h2>
          <p>Track the latest community issues submitted via the reporting system.</p>
        </div>
        <Link to="/report" className="btn btn-primary">
          Report New Issue
        </Link>
      </div>

      <div className="stats-strip">
        <div className="status-card">
          <span>Total</span>
          <strong>{complaints.length}</strong>
        </div>
        <div className="status-card">
          <span>Resolved</span>
          <strong>{complaints.filter((item) => item.status === "Resolved").length}</strong>
        </div>
        <div className="status-card">
          <span>Pending</span>
          <strong>{complaints.filter((item) => item.status === "Pending").length}</strong>
        </div>
      </div>

      {loading ? (
        <div className="page-panel">
          <p>Loading complaints...</p>
        </div>
      ) : complaints.length === 0 ? (
        <div className="page-panel">
          <h3>No complaints found.</h3>
          <p>Report the first issue in your community.</p>
        </div>
      ) : (
        <div className="complaint-list">
          {complaints.map((item) => (
            <ComplaintCard key={item._id} complaint={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;