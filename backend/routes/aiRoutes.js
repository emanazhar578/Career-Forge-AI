const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

// EXISTING (UNCHANGED)
const { analyzeResume, improveResume } = require("../controllers/aiController");

// CAREER FEATURE
const { getCareerAnalysis } = require("../controllers/careerController");

// ==========================
// SAFETY CHECK (IMPORTANT)
// ==========================

// prevent crash if improveResume missing
if (typeof improveResume !== "function") {
  console.warn("⚠️ improveResume is not defined in aiController.js");
}

// ROUTES (UNCHANGED LOGIC)
router.post("/resume", auth, analyzeResume);
router.post("/career-analysis", auth, getCareerAnalysis);

// only register route if function exists (prevents crash)
if (typeof improveResume === "function") {
  router.post("/improve-resume", auth, improveResume);
}

module.exports = router;