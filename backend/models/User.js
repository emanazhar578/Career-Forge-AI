const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  github: String,
  linkedin: String,
  portfolio: String,
});

module.exports = mongoose.model("User", userSchema);