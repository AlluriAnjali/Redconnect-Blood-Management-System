import { Link } from "react-router-dom";

function DonorPortal() {
  return (
    <div
      className="page"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="overlay-box">
        <h1>Become a Donor</h1>
        <p>Choose an option to continue as a donor in RedConnect.</p>

        <div className="cards">
          <div className="card">
            <h3>Donor Login</h3>
            <p>Login to access your dashboard and update donation status.</p>
            <Link to="/donor-login" className="link-btn">Login</Link>
          </div>

          <div className="card">
            <h3>Donor Registration</h3>
            <p>Create a new account and become a lifesaver today.</p>
            <Link to="/register" className="link-btn">Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonorPortal;