/**
 * graphUtils.js
 * Core graph processing logic:
 *   - Build adjacency list (children map) and parent map
 *   - Handle diamond problem (multi-parent: first edge wins)
 *   - Detect cycles using DFS
 *   - Build nested tree JSON
 *   - Calculate depth (longest path from root)
 *   - Build forest (multiple disconnected trees/cycles)
 *   - Generate summary stats
 */

/**
 * Builds the graph from a list of valid, deduplicated edges.
 * Handles the diamond problem: if a child already has a parent,
 * the subsequent edge is ignored (first edge wins).
 *
 * @param {string[]} validEdges - Array of valid "X->Y" edge strings.
 * @returns {{ children: Map<string, string[]>, parents: Map<string, string>, nodes: Set<string> }}
 */
function buildGraph(validEdges) {
  // children: parent -> [child1, child2, ...]
  const children = new Map();
  // parents: child -> parent (first-edge-wins: once set, never overwritten)
  const parents = new Map();
  // all unique nodes
  const nodes = new Set();

  for (const edge of validEdges) {
    const [parent, child] = edge.split("->"); // guaranteed valid format

    nodes.add(parent);
    nodes.add(child);

    // Diamond problem: skip if child already has a parent
    if (parents.has(child)) {
      // First edge already won — skip this edge
      continue;
    }

    // Register parent for this child
    parents.set(child, parent);

    // Add child to parent's children list
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(child);
  }

  return { children, parents, nodes };
}

/**
 * Detects if a component (reachable from a given start node) contains a cycle.
 * Uses iterative DFS with recursion-stack tracking.
 *
 * @param {string} startNode
 * @param {Map<string, string[]>} children
 * @returns {boolean} True if there is a cycle.
 */
function hasCycleInComponent(startNode, children) {
  const visited = new Set();
  const recursionStack = new Set();

  function dfs(node) {
    visited.add(node);
    recursionStack.add(node);

    const childList = children.get(node) || [];
    for (const child of childList) {
      if (!visited.has(child)) {
        if (dfs(child)) return true;
      } else if (recursionStack.has(child)) {
        // Back edge — cycle detected
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  }

  return dfs(startNode);
}

function buildTree(root, children, visited = new Set()) {
  if (visited.has(root)) {
    return {}; // Cycle guard
  }
  visited.add(root);

  const childList = children.get(root) || [];
  const obj = {};
  for (const c of childList) {
    obj[c] = buildTree(c, children, new Set(visited));
  }
  return obj;
}

/**
 * Calculates the depth (longest path length from root to any leaf) in the tree.
 */
function calculateDepth(node, children, visited = new Set()) {
  if (visited.has(node)) return 0;
  visited.add(node);
  
  const childList = children.get(node) || [];
  if (childList.length === 0) return 1;
  
  let maxDepth = 0;
  for (const c of childList) {
    maxDepth = Math.max(maxDepth, calculateDepth(c, children, new Set(visited)));
  }
  return 1 + maxDepth;
}

/**
 * Counts total nodes in a tree.
 */
function countNodes(node, children, visited = new Set()) {
  if (visited.has(node)) return 0;
  visited.add(node);
  
  const childList = children.get(node) || [];
  let count = 1;
  for (const c of childList) {
    count += countNodes(c, children, new Set(visited));
  }
  return count;
}

/**
 * Finds all connected components from the graph.
 * Uses BFS on an undirected view of the graph.
 *
 * @param {Set<string>} nodes
 * @param {Map<string, string[]>} children
 * @param {Map<string, string>} parents
 * @returns {string[][]} Array of components, each being an array of node labels.
 */
function findComponents(nodes, children, parents) {
  const visited = new Set();
  const components = [];

  // Build undirected adjacency for component discovery
  const undirected = new Map();
  for (const node of nodes) {
    if (!undirected.has(node)) undirected.set(node, new Set());
    // Add children edges
    for (const child of children.get(node) || []) {
      undirected.get(node).add(child);
      if (!undirected.has(child)) undirected.set(child, new Set());
      undirected.get(child).add(node);
    }
  }

  for (const node of nodes) {
    if (visited.has(node)) continue;

    // BFS to find all nodes in this component
    const component = [];
    const queue = [node];
    visited.add(node);

    while (queue.length > 0) {
      const current = queue.shift();
      component.push(current);

      for (const neighbor of undirected.get(current) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    components.push(component);
  }

  return components;
}

/**
 * Main function: builds the entire forest from valid edges.
 * Returns an array of hierarchy objects, one per connected component.
 *
 * @param {string[]} validEdges
 * @returns {{ hierarchies: Object[], summary: Object }}
 */
function buildForest(validEdges) {
  // Handle empty input
  if (validEdges.length === 0) {
    return {
      hierarchies: [],
      summary: { total_trees: 0, total_cycles: 0, largest_tree_root: null },
    };
  }

  const { children, parents, nodes } = buildGraph(validEdges);
  const components = findComponents(nodes, children, parents);

  const hierarchies = [];
  let totalCycles = 0;
  let largestSize = -1;
  let largestRoot = null;

  for (const component of components) {
    // Sort component for deterministic processing
    const sortedComponent = [...component].sort();

    // Find roots: nodes in this component with no parent
    const roots = sortedComponent.filter((n) => !parents.has(n));

    // Determine if this component has a cycle
    // We detect cycle from any node in the component
    // (check from each potential root, or from smallest if pure cycle)
    let cycleDetected = false;
    const startNode = roots.length > 0 ? roots[0] : sortedComponent[0];
    cycleDetected = hasCycleInComponent(startNode, children);

    if (cycleDetected) {
      totalCycles++;
      // For cycle: use lexicographically smallest node as "root"
      const cyclicRoot = sortedComponent[0]; // already sorted

      hierarchies.push({
        root: cyclicRoot,
        tree: {},
        has_cycle: true
      });

      // Cycles don't count toward largest_tree comparison
      continue;
    }

    // Non-cyclic: process each root in this component (usually just one)
    // In a well-formed forest, each component has exactly one root
    const componentRoot = roots.length > 0 ? roots[0] : sortedComponent[0];

    const nestedObj = buildTree(componentRoot, children);
    const tree = { [componentRoot]: nestedObj };
    const depth = calculateDepth(componentRoot, children);
    const size = countNodes(componentRoot, children);

    hierarchies.push({
      root: componentRoot,
      has_cycle: false,
      tree,
      depth,
    });

    // Track largest tree (by size, then lexicographically by root for ties)
    if (
      size > largestSize ||
      (size === largestSize && componentRoot < largestRoot)
    ) {
      largestSize = size;
      largestRoot = componentRoot;
    }
  }

  const summary = {
    total_trees: hierarchies.filter((h) => !h.has_cycle).length,
    total_cycles: totalCycles,
    largest_tree_root: largestRoot,
  };

  return { hierarchies, summary };
}

module.exports = { buildForest };
