import "leaflet/dist/leaflet.css"; // ✅ ADD THIS LINE

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";
import { initialBloodBanks } from "./data/bloodBankData";

import Home from "./pages/Home";
import DonorPortal from "./pages/DonorPortal";
import DonorLogin from "./pages/DonorLogin";
import RegisterDonor from "./pages/RegisterDonor";
import DonorDashboard from "./pages/DonorDashboard";
import AdminPortal from "./pages/AdminPortal";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import SearchDonor from "./pages/SearchDonor";
import BloodRequest from "./pages/BloodRequest";
import BloodBanks from "./pages/BloodBanks";
import BloodBankLogin from "./pages/BloodBankLogin";
import BloodBankDashboard from "./pages/BloodBankDashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";
import RegisterBloodBank from "./pages/RegisterBloodBank";

function App() {
  const [bloodBanks, setBloodBanks] = useState(() => {
    const savedData = localStorage.getItem("bloodBanks");
    return savedData ? JSON.parse(savedData) : initialBloodBanks;
  });

  useEffect(() => {
    localStorage.setItem("bloodBanks", JSON.stringify(bloodBanks));
  }, [bloodBanks]);

  const updateBloodStock = (bankId, bloodGroup, units) => {
    setBloodBanks((prevBanks) =>
      prevBanks.map((bank) =>
        bank.id === bankId
          ? {
              ...bank,
              stock: {
                ...bank.stock,
                [bloodGroup]: Number(units),
              },
            }
          : bank
      )
    );
  };

  return (
    <Router>
      <div>
        <nav className="navbar">
          <h2 className="logo">RedConnect</h2>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/donor">Become a Donor</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/search">Search Donor</Link>
            <Link to="/request">Request Blood</Link>
            <Link to="/blood-banks">Blood Banks</Link>
            <Link to="/blood-bank-login">Blood Bank Login</Link>
            <Link to="/about">About</Link>
            
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donor" element={<DonorPortal />} />
          <Route path="/donor-login" element={<DonorLogin />} />
          <Route path="/register" element={<RegisterDonor />} />
          <Route path="/donor-dashboard" element={<DonorDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin-login" element={<AdminLogin />} />
           <Route path="/blood-bank-register" element={<RegisterBloodBank />} />
          <Route
            path="/admin-dashboard"
            element={<AdminDashboard bloodBanks={bloodBanks} />}
          />
         
          <Route
            path="/search"
            element={<SearchDonor bloodBanks={bloodBanks} />}
          />

          <Route path="/request" element={<BloodRequest />} />

          <Route
            path="/blood-banks"
            element={<BloodBanks bloodBanks={bloodBanks} />}
          />

          <Route
            path="/blood-bank-login"
            element={<BloodBankLogin bloodBanks={bloodBanks} />}
          />

          <Route
            path="/blood-bank-dashboard"
            element={
              <BloodBankDashboard
                bloodBanks={bloodBanks}
                updateBloodStock={updateBloodStock}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;