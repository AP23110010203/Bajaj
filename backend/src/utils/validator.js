/**
 * validator.js
 * Utility functions for validating and sanitizing input edges.
 */

// A valid edge is exactly: single uppercase letter -> single uppercase letter
const VALID_EDGE_REGEX = /^[A-Z]->[A-Z]$/;

/**
 * Validates a single edge string.
 * @param {string} edge - The edge string to validate.
 * @returns {boolean} True if valid, false otherwise.
 */
function isValidEdge(edge) {
  if (typeof edge !== "string") return false;
  return VALID_EDGE_REGEX.test(edge.trim());
}

/**
 * Partitions the raw data array into valid edges, invalid entries, and duplicate edges.
 * First-occurrence of a duplicate is kept; subsequent occurrences go to duplicate_edges.
 *
 * @param {string[]} data - Raw input array.
 * @returns {{ validEdges: string[], invalidEntries: string[], duplicateEdges: string[] }}
 */
function partitionInput(data) {
  const validEdges = [];
  const invalidEntries = [];
  const duplicateEdges = [];
  const seen = new Set();

  for (const item of data) {
    const trimmed = typeof item === "string" ? item.trim() : String(item);

    if (!isValidEdge(trimmed)) {
      // Not a valid edge format
      invalidEntries.push(trimmed);
    } else if (seen.has(trimmed)) {
      // Valid but already seen — it's a duplicate
      duplicateEdges.push(trimmed);
    } else {
      // Valid and unique
      seen.add(trimmed);
      validEdges.push(trimmed);
    }
  }

  return { validEdges, invalidEntries, duplicateEdges };
}

module.exports = { isValidEdge, partitionInput };
