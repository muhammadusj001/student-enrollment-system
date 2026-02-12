const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Email is invalid"]
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true,
      validate: {
        validator: (value) => /^\d{10}$/.test(value),
        message: "Phone must contain exactly 10 digits"
      }
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true
    },
    status: {
      type: String,
      default: "Pending",
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);