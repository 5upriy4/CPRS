import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    console.log('Login submit clicked', loginData);
    if (!loginData.email || !loginData.password) {
      return alert("Please provide both email and password.");
    }

    try {
      setIsSubmitting(true);
      const response = await API.post("/users/login", loginData);
      console.log('Login response', response.data);
      localStorage.setItem("token", response.data.token);
      alert("Login successful.");
      navigate("/dashboard");
    } catch (error) {
      console.error('Login error', error);
      alert(error.response?.data?.error || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page page-form">
      <div className="page-panel form-panel">
        <div className="form-header">
          <p className="eyebrow">Welcome Back</p>
          <h2>Login</h2>
          <p>Sign in to view reports, file new issues, and monitor complaint status.</p>
        </div>

        <div className="form-grid">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={loginData.email}
              placeholder="name@example.com"
              onChange={handleChange}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={loginData.password}
              placeholder="Enter your password"
              onChange={handleChange}
            />
          </label>
        </div>

        <button type="button" className="btn btn-primary btn-block" onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Login'}
        </button>
      </div>
    </div>
  );
}

export default Login;