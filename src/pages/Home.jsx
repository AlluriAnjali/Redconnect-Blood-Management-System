import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <div className="home-overlay">
        <h1>RedConnect</h1>
        <p className="home-tagline">One Donation Can Save Many Lives</p>
        <p className="home-text">
          RedConnect connects donors, recipients, hospitals, and blood banks in one
          platform. It helps users quickly search donors, request blood, check blood
          bank availability, and respond faster during emergencies.
        </p>

        <div className="btn-group">
          <Link to="/search" className="link-btn">Search Donors</Link>
          <Link to="/request" className="link-btn">Request Blood</Link>
          <Link to="/blood-banks" className="link-btn">Blood Banks</Link>
          <Link to="/request" className="link-btn">Emergency Request</Link>
        </div>

        <div className="quote-section">
          <h2>“Donate blood and be someone’s silent hero.”</h2>
        </div>

        <div className="stats-section">
          <div className="stat-box">
            <h2>1200+</h2>
            <p>Registered Donors</p>
          </div>
          <div className="stat-box">
            <h2>350+</h2>
            <p>Blood Requests Solved</p>
          </div>
          <div className="stat-box">
            <h2>45+</h2>
            <p>Blood Banks</p>
          </div>
          <div className="stat-box">
            <h2>24/7</h2>
            <p>Emergency Support</p>
          </div>
        </div>

        <div className="image-sections">
          <div
            className="image-card"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80')",
            }}
          >
            <div className="image-card-overlay">
              <h3>Find Donors Fast</h3>
              <p>Search available donors by blood group and location.</p>
            </div>
          </div>

          <div
            className="image-card"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80')",
            }}
          >
            <div className="image-card-overlay">
              <h3>Emergency Blood Requests</h3>
              <p>Raise urgent requests and connect with help quickly.</p>
            </div>
          </div>

          <div
            className="image-card"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80')",
            }}
          >
            <div className="image-card-overlay">
              <h3>Check Blood Banks</h3>
              <p>View blood stock availability from nearby blood banks.</p>
            </div>
          </div>
        </div>

        <footer className="footer">
          <p>RedConnect © 2026 | Saving Lives Through Technology</p>
        </footer>
      </div>
    </div>
  );
}

export default Home;