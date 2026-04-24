/**
 * bfhlController.js
 * Controller for the POST /bfhl endpoint.
 * Orchestrates input validation, graph processing, and response formatting.
 */

const { partitionInput } = require("../utils/validator");
const { buildForest } = require("../utils/graphUtils");

/**
 * POST /bfhl
 * Accepts: { "data": ["A->B", "A->C", ...] }
 * Returns: Full hierarchical analysis with tree, cycles, invalids, duplicates.
 */
async function processBfhl(req, res) {
  try {
    const { data } = req.body;

    // --- Input validation ---
    if (!Array.isArray(data)) {
      return res.status(400).json({
        error: "Invalid request: 'data' must be an array of strings.",
      });
    }

    // Step 1: Partition into valid edges, invalids, duplicates
    const { validEdges, invalidEntries, duplicateEdges } = partitionInput(data);

    // Step 2: Build forest from valid unique edges
    const { hierarchies, summary } = buildForest(validEdges);

    // Step 3: Compose response
    return res.status(200).json({
      user_id: "johndoe_17091999",
      email_id: "john.doe@college.edu",
      college_roll_number: "21CS1001",
      hierarchies,
      invalid_entries: invalidEntries,
      duplicate_edges: duplicateEdges,
      summary,
    });
  } catch (error) {
    console.error("[BFHL] Unexpected error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
}

module.exports = { processBfhl };
