import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function BloodBankLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch(`${API_URL}/api/bloodbanks/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("bloodBank", JSON.stringify(data.bank));
        localStorage.setItem("bankToken", data.token);
        alert("Login successful ✅");
        navigate("/blood-bank-dashboard");
      } else {
        alert(data.message || "Login failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server ❌");
    }
  };

  return (
    <div className="page">
      <div className="overlay-box">
        <p>
  Don’t have an account?{" "}
  <span onClick={() => navigate("/blood-bank-register")}>
    Register here
  </span>
</p>
        <h1>Blood Bank Login</h1>
         
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default BloodBankLogin;