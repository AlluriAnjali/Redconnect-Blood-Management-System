import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function DonorLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/donors/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Login Successful ✅");

        // save user
        localStorage.setItem("donor", JSON.stringify(data.donor));
        localStorage.setItem("donorToken", data.token);

        // redirect
        navigate("/donor-dashboard");
      } else {
        alert(data.message);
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
          "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="overlay-box">
        <h1>Donor Login</h1>
        <p>Login to manage your profile and availability.</p>

        {/* FORM */}
        <form className="form-container" onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
          />

          <button type="submit" className="link-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default DonorLogin;