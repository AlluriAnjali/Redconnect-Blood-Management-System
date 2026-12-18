import express from "express";
import BloodBank from "../models/BloodBank.js";
import fetch from "node-fetch";
import bcrypt from "bcryptjs";
import { auth, createToken } from "../middleware/auth.js";
import { isValidEmail, isValidPhone, isValidPassword } from "../utils/validators.js";

const router = express.Router();

// Remove password before sending data to the frontend
const hidePassword = (doc) => {
  const safe = doc.toObject();
  delete safe.password;
  return safe;
};



// 🌍 Convert location → lat/lng (OpenStreetMap - Nominatim)
const getCoordinates = async (place) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}`,
      {
        headers: {
          "User-Agent": "blood-donation-app",
        },
      }
    );

    const data = await res.json();

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    }

    console.log("❌ No coordinates found for:", place);
    return null;

  } catch (err) {
    console.error("Geocode error:", err);
    return null;
  }
};


// ✅ REGISTER BLOOD BANK
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, location, contact } = req.body;

    if (!name || !email || !password || !location || !contact) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }

    if (!isValidPhone(contact)) {
      return res.status(400).json({ message: "Enter a valid contact number (10 to 15 digits)" });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existing = await BloodBank.findOne({ email });

    if (existing) {
      return res.status(400).json({
        message: "Blood bank already exists",
      });
    }

    // 🌍 Get coordinates
    const geo = await getCoordinates(location + ", Hyderabad, India");

    const hashedPassword = await bcrypt.hash(password, 10);

    const bank = new BloodBank({
      name,
      email,
      password: hashedPassword,
      location,
      contact,

      // ✅ Save coordinates
      lat: geo?.lat ?? null,
      lng: geo?.lng ?? null,

      // ✅ Default stock
      stock: {
        "A+": 0,
        "A-": 0,
        "B+": 0,
        "B-": 0,
        "AB+": 0,
        "AB-": 0,
        "O+": 0,
        "O-": 0,
      },
    });

    await bank.save();

    res.status(201).json({
      message: "Blood bank registered successfully ✅",
      bank: hidePassword(bank),
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


// ✅ LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const bank = await BloodBank.findOne({ email });

    if (!bank || !password || !(await bcrypt.compare(password, bank.password))) {
      return res.status(401).json({
        message: "Invalid credentials ❌",
      });
    }

    res.json({
      message: "Login success ✅",
      token: createToken(bank._id, "bank"),
      bank: hidePassword(bank),
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


// ✅ UPDATE STOCK
router.put("/update", auth("bank"), async (req, res) => {
  try {
    const { stock } = req.body;

    const bank = await BloodBank.findByIdAndUpdate(
      req.user.id,
      { stock },
      { new: true }
    );

    if (!bank) {
      return res.status(404).json({
        message: "Bank not found",
      });
    }

    res.json(hidePassword(bank));

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


// ✅ GET ALL BLOOD BANKS
router.get("/", async (req, res) => {
  try {
    const { bloodGroup, location } = req.query;

    const banks = await BloodBank.find().select("-password");

    const filtered = banks.filter((b) => {

      // 🩸 Blood group filter
      if (bloodGroup && b.stock[bloodGroup] <= 0) {
        return false;
      }

      // 📍 Location filter
      if (location && location.trim() !== "") {
        if (
          !b.location
            .toLowerCase()
            .includes(location.toLowerCase())
        ) {
          return false;
        }
      }

      return true;
    });

    res.json(filtered);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


// ✅ DELETE BLOOD BANK
router.delete("/:id", auth("admin"), async (req, res) => {
  try {
    const bank = await BloodBank.findByIdAndDelete(req.params.id);

    if (!bank) {
      return res.status(404).json({
        message: "Blood bank not found",
      });
    }

    res.json({
      message: "Blood bank deleted successfully ✅",
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


export default router;