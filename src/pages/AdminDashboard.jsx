import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [donors, setDonors] = useState([]);
  const [bloodBanks, setBloodBanks] = useState([]);

  const navigate = useNavigate();

  // Sends the admin token and returns to login if it has expired
  const adminFetch = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    });

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("adminToken");
      navigate("/admin-login");
      throw new Error("Please log in again");
    }

    return res;
  };

  // ✅ PROTECT ADMIN PAGE
  useEffect(() => {
    const isAdmin = localStorage.getItem("adminToken");

    if (!isAdmin) {
      navigate("/admin-login");
    } else {
      fetchRequests();
      fetchDonors();
      fetchBloodBanks();
    }
  }, [navigate]);

  // ✅ FETCH REQUESTS
  const fetchRequests = async () => {
    try {
      const res = await adminFetch(`${API_URL}/api/requests`);
      const data = await res.json();
      setRequests(data);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ FETCH DONORS
  const fetchDonors = async () => {
    try {
      const res = await fetch(`${API_URL}/api/donors`);
      const data = await res.json();
      setDonors(data);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ FETCH BLOOD BANKS
  const fetchBloodBanks = async () => {
    try {
      const res = await fetch(`${API_URL}/api/bloodbanks`);
      const data = await res.json();
      setBloodBanks(data);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ UPDATE REQUEST STATUS
  const updateStatus = async (id, status) => {
    try {
      await adminFetch(`${API_URL}/api/requests/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      fetchRequests();
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ DELETE DONOR
  const deleteDonor = async (id) => {
    try {
      await adminFetch(`${API_URL}/api/donors/${id}`, {
        method: "DELETE",
      });

      fetchDonors();
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ DELETE BLOOD BANK
  const deleteBloodBank = async (id) => {
    try {
      await adminFetch(`${API_URL}/api/bloodbanks/${id}`, {
        method: "DELETE",
      });

      fetchBloodBanks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className="page"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="overlay-box">
        <h1>Admin Dashboard</h1>

        {/* 🔴 DONORS */}
        <h2>Registered Donors</h2>

        <div className="cards">
          {donors.length > 0 ? (
            donors.map((donor) => (
              <div className="card" key={donor._id}>
                <h3>{donor.name}</h3>

                <p>Blood Group: {donor.bloodGroup}</p>
                <p>Location: {donor.location}</p>
                <p>Phone: {donor.phone}</p>

                <button onClick={() => deleteDonor(donor._id)}>
                  Delete Donor ❌
                </button>
              </div>
            ))
          ) : (
            <p>No donors found</p>
          )}
        </div>

        {/* 🔵 BLOOD BANKS */}
        <h2>Blood Banks</h2>

        <div className="cards">
          {bloodBanks.length > 0 ? (
            bloodBanks.map((bank) => (
              <div className="card" key={bank._id}>
                <h3>{bank.name}</h3>

                <p>Location: {bank.location}</p>
                <p>Contact: {bank.contact}</p>

                <p>
                  A+: {bank.stock?.["A+"] || 0} | O+:{" "}
                  {bank.stock?.["O+"] || 0}
                </p>

                <button onClick={() => deleteBloodBank(bank._id)}>
                  Delete Bank ❌
                </button>
              </div>
            ))
          ) : (
            <p>No blood banks found</p>
          )}
        </div>

        {/* 🟡 REQUESTS */}
        <h2>Blood Requests</h2>

        <div className="cards">
          {requests.length > 0 ? (
            requests.map((req) => (
              <div className="card" key={req._id}>
                <h3>{req.name}</h3>

                <p>Blood Group: {req.bloodGroup}</p>
                <p>Location: {req.location}</p>
                <p>Units: {req.units}</p>
                <p>Contact: {req.contact}</p>
                <p>Status: {req.status}</p>

                <button onClick={() => updateStatus(req._id, "Approved")}>
                  Approve ✅
                </button>

                <button onClick={() => updateStatus(req._id, "Rejected")}>
                  Reject ❌
                </button>
              </div>
            ))
          ) : (
            <p>No requests found</p>
          )}
        </div>

        {/* 🚪 LOGOUT */}
        <button
          className="link-btn"
          style={{ marginTop: "20px" }}
          onClick={() => {
            localStorage.removeItem("adminToken");
            navigate("/admin-login");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;