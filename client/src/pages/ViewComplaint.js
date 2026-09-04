import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function ViewComplaint() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await API.get(`/complaints/${id}`);
        setComplaint(response.data);
      } catch (err) {
        setError(err.response?.data?.error || "Unable to load complaint.");
      }
    };

    fetchComplaint();
  }, [id]);

  if (error) {
    return (
      <div className="page page-detail">
        <div className="page-panel">
          <h2>Complaint Not Found</h2>
          <p>{error}</p>
          <button className="btn btn-secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="page page-detail">
        <div className="page-panel">
          <h2>Loading complaint...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-detail">
      <div className="page-panel">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Complaint Detail</p>
            <h2>{complaint.title}</h2>
          </div>
          <button className="btn btn-secondary" onClick={() => navigate("/dashboard")}>Back</button>
        </div>

        <div className="detail-grid">
          <div className="detail-card">
            <p className="label">Category</p>
            <p>{complaint.category}</p>
          </div>
          <div className="detail-card">
            <p className="label">Status</p>
            <p>{complaint.status}</p>
          </div>
          <div className="detail-card">
            <p className="label">Location</p>
            <p>{complaint.location || "Not specified"}</p>
          </div>
          <div className="detail-card">
            <p className="label">Reported on</p>
            <p>{new Date(complaint.createdAt).toLocaleString()}</p>
          </div>
        </div>

        <div className="complaint-body">
          <p className="label">Description</p>
          <p>{complaint.description}</p>
        </div>

        {complaint.imageUrl && (
          <div className="complaint-image">
            <img src={complaint.imageUrl} alt={complaint.title} />
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewComplaint;
