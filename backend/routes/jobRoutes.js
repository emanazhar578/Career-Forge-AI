const express = require("express");
const router = express.Router();
const { getJobs } = require("../controllers/jobController");

// IMPORTANT: THIS IS YOUR ENDPOINT
router.post("/jobs", getJobs);

module.exports = router;