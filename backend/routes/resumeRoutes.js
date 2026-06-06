const router = require("express").Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  uploadResume,
  getResumes,
} = require("../controllers/resumeController");

router.post("/upload", auth, upload.single("file"), uploadResume);

router.get("/", auth, getResumes || ((req, res) => res.json([])));

module.exports = router;