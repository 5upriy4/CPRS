import { Link } from "react-router-dom";

function ComplaintCard({ complaint }) {
  return (
    <article className="complaint-card">
      <div className="complaint-card-header">
        <div>
          <h3>{complaint.title}</h3>
          <p className="complaint-meta">{complaint.category} • {complaint.location || "Location not specified"}</p>
        </div>
        <span className={`status-pill ${complaint.status?.toLowerCase()}`}>{complaint.status}</span>
      </div>

      <p className="complaint-description">{complaint.description}</p>

      {complaint.imageUrl && (
        <div className="complaint-thumb">
          <img src={complaint.imageUrl} alt={complaint.title} />
        </div>
      )}

      <div className="complaint-footer">
        <span>Reported: {new Date(complaint.createdAt).toLocaleDateString()}</span>
        <Link className="btn btn-link" to={`/complaints/${complaint._id}`}>
          View Status
        </Link>
      </div>
    </article>
  );
}

export default ComplaintCard;