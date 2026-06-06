require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// =====================
// Middleware (UNCHANGED)
// =====================
app.use(cors());
app.use(express.json());

// =====================
// Routes
// =====================
const jobRoutes = require("./routes/jobRoutes");

// ✅ FIXED (IMPORTANT)
app.use("/api", jobRoutes);

// EXISTING ROUTE (DO NOT CHANGE)
app.use("/interview", require("./routes/interviewRoutes"));

// FIX ADDED (KEEP AS IT IS)
app.use("/api/interview", require("./routes/interviewRoutes"));

// OTHER ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/resume", require("./routes/resumeRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

// =====================
// Test Route
// =====================
app.get("/", (req, res) => {
  res.send("API Running");
});

// =====================
// MongoDB + Server
// =====================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () =>
      console.log("Server running on port 5000")
    );
  })
  .catch((err) => console.log(err));