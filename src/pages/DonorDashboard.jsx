import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function DonorDashboard() {
  const [donor, setDonor] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedDonor = localStorage.getItem("donor");

    if (!storedDonor) {
      navigate("/donor-login");
    } else {
      setDonor(JSON.parse(storedDonor));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("donor");
    localStorage.removeItem("donorToken");
    navigate("/donor-login");
  };

  // Days left before the donor can donate again (90 days rule)
  const daysLeft = () => {
    if (!donor.lastDonated) return 0;

    const diffDays =
      (new Date() - new Date(donor.lastDonated)) / (1000 * 60 * 60 * 24);

    return Math.max(0, Math.ceil(90 - diffDays));
  };

  const isEligible = () => daysLeft() === 0;

  // Age and health based eligibility is decided at registration
  const canDonate = () => donor.available && isEligible();

  const handleRecordDonation = async () => {
    if (!window.confirm("Record today as your last donation date?")) return;

    try {
      const res = await fetch(`${API_URL}/api/donors/donate`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("donorToken")}`,
        },
      });

      const data = await res.json();

      if (res.status === 401 || res.status === 403) {
        handleLogout();
        return;
      }

      if (res.ok) {
        localStorage.setItem("donor", JSON.stringify(data.donor));
        setDonor(data.donor);
        setIsError(false);
        setMessage(data.message);
      } else {
        setIsError(true);
        setMessage(data.message || "Could not record donation");
      }
    } catch (error) {
      console.error(error);
      setIsError(true);
      setMessage("Error connecting to server ❌");
    }
  };

  if (!donor) return <p>Loading...</p>;

  return (
    <div className="page">
      <div className="overlay-box">
        <h1>Welcome, {donor.name} 👋</h1>

        <div className="card">
          <p><strong>Email:</strong> {donor.email}</p>
          <p><strong>Phone:</strong> {donor.phone}</p>
          <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
          <p><strong>Location:</strong> {donor.location}</p>
          <p><strong>Age:</strong> {donor.age}</p>

          <p>
            <strong>Last Donated:</strong>{" "}
            {donor.lastDonated
              ? new Date(donor.lastDonated).toLocaleDateString()
              : "Not donated yet"}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {canDonate() ? "Available 🟢" : "Not Available 🔴"}
          </p>

          <p>
            <strong>Eligible to Donate:</strong>{" "}
            {canDonate() ? "Yes ✅" : "No ❌"}
            {donor.available && !isEligible() && ` (again in ${daysLeft()} days)`}
          </p>
        </div>

        {message && (
          <p style={{ color: isError ? "#c0392b" : "#1e8449", fontWeight: "bold" }}>
            {message}
          </p>
        )}

        <button
          className="link-btn"
          onClick={handleRecordDonation}
          disabled={!canDonate()}
        >
          Record Donation
        </button>

        <button className="link-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default DonorDashboard;
