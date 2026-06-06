const router = require("express").Router();
const {
  register,
  login,
  getProfile,
  updateProfile
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);

router.get("/me", authMiddleware, getProfile);
router.put("/update", authMiddleware, updateProfile);

module.exports = router;