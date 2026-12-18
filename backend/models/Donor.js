/* import mongoose from "mongoose";

const donorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 0,
    },

    // ✅ CONTROLLED VALUES
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },

    // ✅ IMPORTANT FOR ELIGIBILITY
    healthIssues: {
      type: String,
      required: true,
      enum: ["None", "Minor", "Major"],
    },

    // ✅ USED FOR 90 DAYS RULE
    lastDonated: {
      type: Date,
      default: null,
    },

    // ✅ BASIC AVAILABILITY FLAG
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // 🔥 adds createdAt & updatedAt automatically
  }
);

export default mongoose.model("Donor", donorSchema);   */



/*import mongoose from "mongoose";

const donorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: { type: String, required: true },

    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },

    location: { type: String, required: true, trim: true },

    phone: { type: String, required: true, trim: true },

    age: { type: Number, required: true, min: 0 },

    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },

    healthIssues: {
      type: String,
      required: true,
      enum: ["None", "Minor", "Major"],
    },

    lastDonated: {
      type: Date,
      default: null,
    },

    available: {
      type: Boolean,
      default: true,
    },

    // ✅ ADD THESE (IMPORTANT)
    lat: {
      type: Number,
      default: null,
    },

    lng: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Donor", donorSchema);*/
import mongoose from "mongoose";

const donorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: { type: String, required: true },

    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },

    location: { type: String, required: true, trim: true },

    phone: { type: String, required: true, trim: true },

    age: { type: Number, required: true, min: 0 },

    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },

    healthIssues: {
      type: String,
      required: true,
      enum: ["None", "Minor", "Major"],
    },

    lastDonated: {
      type: Date,
      default: null,
    },

    available: {
      type: Boolean,
      default: true,
    },

    // 🌍 LOCATION COORDINATES (FOR MAP)
    lat: {
      type: Number,
    },

    lng: {
      type: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Donor", donorSchema);