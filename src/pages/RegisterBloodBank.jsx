import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function RegisterBloodBank() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
    contact: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/bloodbanks/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Registered successfully ✅");
        navigate("/blood-bank-login");
      } else {
        alert(data.message || "Registration failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  return (
    <div className="page">
      <div className="overlay-box">
        <h1>Register Blood Bank</h1>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <input
          name="location"
          placeholder="Location (Ex: Kukatpally)"
          onChange={handleChange}
        />
        <input
          name="contact"
          placeholder="Contact Number"
          onChange={handleChange}
        />

        <button onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}

export default RegisterBloodBank;