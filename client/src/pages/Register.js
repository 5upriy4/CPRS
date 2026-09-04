import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    console.log('Register submit clicked', user);
    if (!user.name || !user.email || !user.password) {
      return alert("Please fill in all fields.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(user.email)) {
      return alert("Please enter a valid email address.");
    }

    if (user.password.length < 6) {
      return alert("Password should be at least 6 characters.");
    }

    try {
      setIsSubmitting(true);
      const res = await API.post("/users/register", user);
      console.log('Register response', res.data);
      alert("Registration successful. Please login.");
      navigate("/login");
    } catch (error) {
      console.error('Register error', error);
      alert(error.response?.data?.error || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page page-form">
      <div className="page-panel form-panel">
        <div className="form-header">
          <p className="eyebrow">Create Your Account</p>
          <h2>Register</h2>
          <p>Join the community reporting system and start submitting civic issues.</p>
        </div>

        <div className="form-grid">
          <label>
            Name
            <input
              type="text"
              name="name"
              value={user.name}
              placeholder="Your full name"
              onChange={handleChange}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={user.email}
              placeholder="name@example.com"
              onChange={handleChange}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={user.password}
              placeholder="Create a password"
              onChange={handleChange}
            />
          </label>
        </div>

        <button type="button" className="btn btn-primary btn-block" onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? 'Registering...' : 'Register'}
        </button>
      </div>
    </div>
  );
}

export default Register;