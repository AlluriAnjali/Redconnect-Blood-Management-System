import { Link } from "react-router-dom";

function AdminPortal() {
  return (
    <div
      className="page"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="overlay-box">
        <h1>Admin Portal</h1>
        <p>Login as admin to manage donors, blood stock, and requests.</p>

        <div className="cards">
          <div className="card">
            <h3>Admin Login</h3>
            <p>Access the control panel and manage RedConnect operations.</p>
            <Link to="/admin-login" className="link-btn">Admin Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPortal;