const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["Admin", "Agent", "Student"],
      default: "Student"
    },
    status: {
      type: String,
      enum: ["approved", "pending"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);