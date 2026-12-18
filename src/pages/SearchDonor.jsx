import { useState } from "react";
import SearchMap from "./SearchMap";
import { API_URL } from "../config";

function SearchDonor() {
  const [selectedGroup, setSelectedGroup] = useState("");
  const [location, setLocation] = useState("");
  const [searched, setSearched] = useState(false);
  const [viewMode, setViewMode] = useState("cards");

  const [donors, setDonors] = useState([]);
  const [bloodBanks, setBloodBanks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [visibleContacts, setVisibleContacts] = useState({});

  const toggleContact = (id) => {
    setVisibleContacts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // ✅ MAIN SEARCH
  const handleSearch = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams();
      if (selectedGroup) params.append("bloodGroup", selectedGroup);
      if (location) params.append("location", location);

      // 🔴 DONORS
      const donorRes = await fetch(
        `${API_URL}/api/donors?${params.toString()}`
      );
      const donorData = await donorRes.json();

      console.log("Donors:", donorData);

      // 🔵 BLOOD BANKS
      const bankRes = await fetch(
        `${API_URL}/api/bloodbanks?${params.toString()}`
      );
      const bankData = await bankRes.json();

      console.log("BloodBanks:", bankData);

      // ✅ FILTER VALID COORDINATES ONLY
      const validDonors = donorData.filter(
        (d) => d.lat !== null && d.lng !== null
      );

      const validBanks = bankData.filter(
        (b) => b.lat !== null && b.lng !== null
      );

      console.log("Valid Donors:", validDonors);
      console.log("Valid Banks:", validBanks);

      setDonors(validDonors);
      setBloodBanks(validBanks);
      setSearched(true);

    } catch (error) {
      console.error(error);
      alert("Error fetching data ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="overlay-box">
        <h1>Search Blood Availability</h1>

        <div className="form-container">
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
          >
            <option value="">Select Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>

          <input
            type="text"
            placeholder="Enter Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button onClick={handleSearch}>Search</button>
        </div>

        {loading && <p>Loading...</p>}

        {searched && !loading && (
          <>
            <div className="btn-group">
              <button onClick={() => setViewMode("cards")}>Cards</button>
              <button onClick={() => setViewMode("map")}>Map</button>
            </div>

            {/* ✅ CARDS */}
            {viewMode === "cards" && (
              <>
                <h2>Available Donors</h2>

                <div className="cards">
                  {donors.length > 0 ? (
                    donors.map((donor) => (
                      <div className="card" key={donor._id}>
                        <h3>{donor.name}</h3>
                        <p>Blood Group: {donor.bloodGroup}</p>
                        <p>Location: {donor.location}</p>

                        <button onClick={() => toggleContact(donor._id)}>
                          {visibleContacts[donor._id]
                            ? "Hide Contact ❌"
                            : "View Contact 📞"}
                        </button>

                        {visibleContacts[donor._id] && (
                          <>
                            <p>Phone: {donor.phone}</p>
                            <a href={`tel:${donor.phone}`}>
                              <button>Call Now 📞</button>
                            </a>
                          </>
                        )}
                      </div>
                    ))
                  ) : (
                    <p>No donors found</p>
                  )}
                </div>

                <h2>Blood Banks</h2>

                <div className="cards">
                  {bloodBanks.length > 0 ? (
                    bloodBanks.map((bank) => (
                      <div className="card" key={bank._id}>
                        <h3>{bank.name}</h3>
                        <p>{bank.location}</p>

                        <button onClick={() => toggleContact(bank._id)}>
                          {visibleContacts[bank._id]
                            ? "Hide Contact ❌"
                            : "View Contact 📞"}
                        </button>

                        {visibleContacts[bank._id] && (
                          <>
                            <p>Contact: {bank.contact}</p>
                            <a href={`tel:${bank.contact}`}>
                              <button>Call Now 📞</button>
                            </a>
                          </>
                        )}
                      </div>
                    ))
                  ) : (
                    <p>No blood banks found</p>
                  )}
                </div>
              </>
            )}

            {/* ✅ MAP */}
            {viewMode === "map" && (
              <SearchMap donors={donors} bloodBanks={bloodBanks} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default SearchDonor;