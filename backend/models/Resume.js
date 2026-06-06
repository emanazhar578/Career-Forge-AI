const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  userId: String,
  file: String,
  atsScore: Number,
  missingSkills: [String],
  suggestions: String,
});

module.exports = mongoose.model("Resume", resumeSchema);