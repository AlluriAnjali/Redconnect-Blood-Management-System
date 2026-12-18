import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  name: String,
  bloodGroup: String,
  location: String,
  units: Number,
  contact: String,
  status: {
    type: String,
    default: "Pending", // Pending / Approved / Rejected
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Request", requestSchema);