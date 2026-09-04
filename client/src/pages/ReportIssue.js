import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function ReportIssue() {
  const navigate = useNavigate();
  const [issue, setIssue] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setIssue({
      ...issue,
      [e.target.name]: e.target.value,
    });
  };

  const handleFile = (e) => {
    setImageFile(e.target.files[0] || null);
  };

  const handleSubmit = async () => {
    if (!issue.title || !issue.description || !issue.category || !issue.location) {
      return alert("Please complete all fields before submitting.");
    }

    try {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("title", issue.title);
      formData.append("description", issue.description);
      formData.append("category", issue.category);
      formData.append("location", issue.location);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      await API.post("/complaints/report", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Issue reported successfully.");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.error || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page page-form">
      <div className="page-panel form-panel">
        <div className="form-header">
          <p className="eyebrow">New Complaint</p>
          <h2>Report an Issue</h2>
          <p>Provide a few details and attach a photo to improve responsiveness.</p>
        </div>

        <div className="form-grid">
          <label>
            Issue Title
            <input
              type="text"
              name="title"
              value={issue.title}
              placeholder="Brief summary of the problem"
              onChange={handleChange}
            />
          </label>
          <label className="full-span">
            Description
            <textarea
              name="description"
              value={issue.description}
              placeholder="Describe the issue in detail"
              rows={5}
              onChange={handleChange}
            />
          </label>
          <label>
            Category
            <select name="category" value={issue.category} onChange={handleChange}>
              <option value="">Select category</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Garbage">Garbage</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Streetlight">Streetlight</option>
            </select>
          </label>
          <label>
            Location
            <input
              type="text"
              name="location"
              value={issue.location}
              placeholder="Enter the location or address"
              onChange={handleChange}
            />
          </label>
          <label className="full-span">
            Upload Image (optional)
            <input type="file" name="image" accept="image/*" onChange={handleFile} />
          </label>
        </div>

        <button type="button" className="btn btn-primary btn-block" onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Issue'}
        </button>
      </div>
    </div>
  );
}

export default ReportIssue;