import { useState } from "react";
import { API_URL } from "../config";

function BloodRequest() {
  const [formData, setFormData] = useState({
    name: "",
    bloodGroup: "",
    location: "",
    units: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          units: Number(formData.units),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Blood Request Submitted Successfully ✅");
        setFormData({
          name: "",
          bloodGroup: "",
          location: "",
          units: "",
          contact: "",
        });
      } else {
        alert(data.message || "Error submitting request ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }
  };

  return (
    <div
      className="page"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1612277795421-9bc7706a4a39?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="overlay-box">
        <h1>Blood Request Form</h1>
        <p>Submit urgent blood requirements for patients in need.</p>

        {/* ✅ FORM START */}
        <form className="form-container" onSubmit={handleSubmit}>
          
          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <select
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            required
          >
            <option value="">Required Blood Group</option>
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
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="units"
            placeholder="Units Required"
            value={formData.units}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Request</button>
        </form>
        {/* ✅ FORM END */}
      </div>
    </div>
  );
}

export default BloodRequest;