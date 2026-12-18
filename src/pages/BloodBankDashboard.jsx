import { useEffect, useState } from "react";
import { API_URL } from "../config";

function BloodBankDashboard() {
  const [bank, setBank] = useState(null);
  const [stock, setStock] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bloodBank"));
    if (saved) {
      setBank(saved);
      setStock(saved.stock || {});
    }
  }, []);

  const handleChange = (group, value) => {
    setStock({ ...stock, [group]: Number(value) });
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/bloodbanks/update`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("bankToken")}`,
          },
          body: JSON.stringify({ stock }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Stock updated successfully ✅");
        localStorage.setItem("bloodBank", JSON.stringify(data));
      } else {
        alert(data.message || "Update failed ❌");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!bank) return <p>Please login first</p>;

  return (
    <div className="page">
      <div className="overlay-box">
        <h1>{bank.name} Dashboard</h1>

        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
          <div key={group}>
            <label>{group}</label>
            <input
              type="number"
              value={stock[group] || 0}
              onChange={(e) => handleChange(group, e.target.value)}
            />
          </div>
        ))}

        <button onClick={handleUpdate}>Update Stock</button>
      </div>
    </div>
  );
}

export default BloodBankDashboard;