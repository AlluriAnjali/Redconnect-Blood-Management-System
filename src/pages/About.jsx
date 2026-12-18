function About() {
  return (
    <div
      className="page"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="overlay-box">
        <h1>About RedConnect</h1>
        <p>
          RedConnect is a smart blood donation platform built to connect donors,
          hospitals, blood banks, and patients during emergencies.
        </p>

        <div className="cards">
          <div className="card">
            <h3>Mission</h3>
            <p>To make blood access faster and easier for everyone.</p>
          </div>
          <div className="card">
            <h3>Vision</h3>
            <p>No life should be lost because blood was not found on time.</p>
          </div>
          <div className="card">
            <h3>Impact</h3>
            <p>Building a connected digital network for saving lives.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;