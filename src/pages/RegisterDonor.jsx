import { useState } from "react";
import { API_URL } from "../config";

function RegisterDonor() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bloodGroup: "",
    location: "",
    phone: "",
    age: "",
    gender: "",
    healthIssues: "",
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
      const res = await fetch(`${API_URL}/api/donors/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message);

        // ✅ CLEAR FORM
        setFormData({
          name: "",
          email: "",
          password: "",
          bloodGroup: "",
          location: "",
          phone: "",
          age: "",
          gender: "",
          healthIssues: "",
        });
      } else {
        alert(data.message || "Registration failed ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Error registering donor ❌");
    }
  };

  return (
    <div className="page">
      <div className="overlay-box">
        <h1>Donor Registration</h1>

        <form className="form-container" onSubmit={handleSubmit}>
          
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {/* ✅ GENDER */}
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <select
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            required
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
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          {/* ✅ HEALTH ISSUES */}
      <select
  name="healthIssues"
  value={formData.healthIssues}
  onChange={handleChange}
  required
>
  <option value="">Any Health Issues?</option>
  <option value="None">None</option>
  <option value="Minor">Minor Issues</option>
  <option value="Major">Major Issues</option>
</select>
          <button type="submit" className="link-btn">
            Register Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterDonor;