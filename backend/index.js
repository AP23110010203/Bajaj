/**
 * index.js — Express Server Entry Point
 * SRM Full Stack Engineering Challenge — Backend
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const bfhlRoutes = require("./src/routes/bfhlRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: "*", // Allow all origins (tighten in production)
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ─── Health Check ──────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "SRM BFHL API is running 🚀",
    endpoints: {
      "POST /bfhl": "Process hierarchical edge data",
    },
  });
});

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use("/bfhl", bfhlRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("[Global Error]", err);
  res.status(500).json({ error: "An unexpected error occurred." });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  SRM BFHL Backend running on http://localhost:${PORT}`);
  console.log(`    POST http://localhost:${PORT}/bfhl`);
  console.log(`    Press Ctrl+C to stop.\n`);
});
