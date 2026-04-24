/**
 * bfhlRoutes.js
 * Defines the Express router for the BFHL endpoint.
 */

const express = require("express");
const router = express.Router();
const { processBfhl } = require("../controllers/bfhlController");

// POST /bfhl — main endpoint
router.post("/", processBfhl);

module.exports = router;
