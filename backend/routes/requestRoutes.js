import express from "express";
import Request from "../models/Request.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// ✅ CREATE REQUEST
router.post("/", async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.status(201).json({ message: "Blood Request Created" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ GET ALL REQUESTS (for admin later)
router.get("/", auth("admin"), async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.put("/:id", auth("admin"), async (req, res) => {
  try {
    const { status } = req.body;

    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(updatedRequest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;