import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">CPRS</Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        {!token && <Link to="/register">Register</Link>}
        {!token && <Link to="/login">Login</Link>}
        {token && <Link to="/dashboard">Dashboard</Link>}
        {token && <Link to="/report">Report Issue</Link>}
        {token && (
          <button type="button" className="btn-link logout-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;