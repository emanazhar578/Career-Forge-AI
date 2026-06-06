const express = require("express");
const router = express.Router();

const {
  startInterview,
  evaluateAnswer,
  finalEvaluate
} = require("../controllers/interviewController");

// START
router.post("/start", startInterview);

// PER QUESTION (optional)
router.post("/evaluate", evaluateAnswer);

// 🔥 FINAL EVALUATION (THIS WAS MISSING MOST LIKELY)
router.post("/final-evaluate", finalEvaluate);

module.exports = router;