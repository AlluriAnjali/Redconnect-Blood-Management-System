import { useState } from "react";

function BloodBanks({ bloodBanks }) {
  const [selectedGroup, setSelectedGroup] = useState("");
  const [location, setLocation] = useState("");

  const filteredBanks = bloodBanks.filter((bank) => {
    const matchGroup = selectedGroup
      ? bank.stock[selectedGroup] > 0
      : true;

    const matchLocation = location
      ? bank.location.toLowerCase().includes(location.toLowerCase())
      : true;

    return matchGroup && matchLocation;
  });

  return (
    <div className="page">
      <div className="overlay-box">
        <h1>Blood Bank Availability</h1>
        <p>Search blood banks by blood group and location.</p>

        <div className="form-container">
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
          >
            <option value="">Select Required Blood Group</option>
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
            placeholder="Enter City or Area"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="cards">
          {filteredBanks.length > 0 ? (
            filteredBanks.map((bank) => (
              <div className="card" key={bank.id}>
                <h3>{bank.name}</h3>
                <p>Location: {bank.location}</p>

                {selectedGroup ? (
                  <p>
                    {selectedGroup}: {bank.stock[selectedGroup]} Units
                  </p>
                ) : (
                  <>
                    <p>O+: {bank.stock["O+"]} Units</p>
                    <p>A+: {bank.stock["A+"]} Units</p>
                    <p>B+: {bank.stock["B+"]} Units</p>
                    <p>AB+: {bank.stock["AB+"]} Units</p>
                  </>
                )}
              </div>
            ))
          ) : (
            <p>No blood banks found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default BloodBanks;