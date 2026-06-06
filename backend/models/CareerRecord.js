const mongoose = require("mongoose");

const CareerRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  resumeScore: { type: Number, default: 0 },
  interviewScore: { type: Number, default: 0 },
  careerScore: { type: Number, default: 0 },

  level: { type: String, default: "Beginner" },
  feedback: { type: String, default: "" },
  nextSteps: [String],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("CareerRecord", CareerRecordSchema);