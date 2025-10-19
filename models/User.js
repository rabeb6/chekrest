// models/User.js

const mongoose = require("mongoose");

// Define User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Name is required
  },
  email: {
    type: String,
    required: true,
    unique: true, // Prevent duplicate emails
  },
  age: {
    type: Number,
    default: 18, // Default age
  },
});

// Export User model
module.exports = mongoose.model("User", userSchema);
