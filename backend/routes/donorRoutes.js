import express from "express";
import Donor from "../models/Donor.js";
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


// 🌍 Convert location → lat/lng (OpenStreetMap)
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


// ✅ REGISTER DONOR
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      bloodGroup,
      location,
      phone,
      age,
      gender,
      healthIssues,
    } = req.body;

    // 🔒 Validation
    if (
      !name ||
      !email ||
      !password ||
      !bloodGroup ||
      !location ||
      !phone ||
      !age ||
      !gender ||
      !healthIssues
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }

    if (!isValidPhone(phone)) {
      return res.status(400).json({ message: "Enter a valid phone number (10 to 15 digits)" });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    if (!Number.isFinite(Number(age)) || Number(age) < 1 || Number(age) > 100) {
      return res.status(400).json({ message: "Enter a valid age" });
    }

    // ✅ Check existing donor
    const existingDonor = await Donor.findOne({ email });

    if (existingDonor) {
      return res.status(400).json({
        message: "Donor already exists",
      });
    }

    // ✅ Eligibility
    let available = true;

    if (age < 18 || healthIssues === "Major") {
      available = false;
    }

    // 🌍 Get coordinates
    const geo = await getCoordinates(location + ", Hyderabad, India");

    const hashedPassword = await bcrypt.hash(password, 10);

    const donor = new Donor({
      name,
      email,
      password: hashedPassword,
      bloodGroup,
      location,
      phone,
      age,
      gender,
      healthIssues,
      available,
      lastDonated: null,

      // ✅ Coordinates
      lat: geo?.lat ?? null,
      lng: geo?.lng ?? null,
    });

    await donor.save();

    res.status(201).json({
      message: available
        ? "Donor Registered & Eligible ✅"
        : "Registered but NOT eligible ❌",
      donor: hidePassword(donor),
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// ✅ LOGIN DONOR
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const donor = await Donor.findOne({ email });

    if (!donor || !password || !(await bcrypt.compare(password, donor.password))) {
      return res.status(401).json({
        message: "Invalid Credentials ❌",
      });
    }

    res.json({
      message: "Login Successful ✅",
      token: createToken(donor._id, "donor"),
      donor: hidePassword(donor),
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// ✅ RECORD DONATION
router.put("/donate", auth("donor"), async (req, res) => {
  try {
    const donor = await Donor.findById(req.user.id);

    if (!donor) {
      return res.status(404).json({
        message: "Donor not found",
      });
    }

    if (donor.age < 18 || donor.healthIssues === "Major") {
      return res.status(400).json({
        message: "You are not eligible to donate",
      });
    }

    const today = new Date();

    if (donor.lastDonated) {
      const diffDays =
        (today - new Date(donor.lastDonated)) /
        (1000 * 60 * 60 * 24);

      if (diffDays < 90) {
        return res.status(400).json({
          message: `Not eligible. Try after ${Math.ceil(
            90 - diffDays
          )} days`,
        });
      }
    }

    donor.lastDonated = today;

    await donor.save();

    res.json({
      message: "Donation recorded successfully 🩸",
      donor: hidePassword(donor),
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// ✅ SEARCH DONORS
router.get("/", async (req, res) => {
  try {
    let { bloodGroup, location } = req.query;

    const donors = await Donor.find().select("-password");

    const today = new Date();

    const eligibleDonors = donors.filter((d) => {

      // ❌ Underage
      if (d.age < 18) return false;

      // ❌ Major health issue
      if (d.healthIssues === "Major") return false;

      // ❌ 90 days rule
      if (d.lastDonated) {
        const diffDays =
          (today - new Date(d.lastDonated)) /
          (1000 * 60 * 60 * 24);

        if (diffDays < 90) return false;
      }

      // 🩸 Blood group filter
      if (bloodGroup && bloodGroup.trim() !== "") {
        if (d.bloodGroup !== bloodGroup.trim()) {
          return false;
        }
      }

      // 📍 Location filter
      if (location && location.trim() !== "") {
        if (
          !d.location
            .toLowerCase()
            .includes(location.toLowerCase())
        ) {
          return false;
        }
      }

      return true;
    });

    res.json(eligibleDonors);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// ✅ DELETE DONOR
router.delete("/:id", auth("admin"), async (req, res) => {
  try {
    const donor = await Donor.findByIdAndDelete(req.params.id);

    if (!donor) {
      return res.status(404).json({
        message: "Donor not found",
      });
    }

    res.json({
      message: "Donor deleted successfully ✅",
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


export default router;