import Tree from 'react-d3-tree';
import { useState, useCallback } from 'react';

// Function to convert our backend nested tree structure to react-d3-tree format
const transformToD3Tree = (treeObj, nodeName, isRoot = false, hasCycle = false) => {
  if (!nodeName) return null;

  const childrenNames = Object.keys(treeObj || {});

  const d3Node = {
    name: nodeName,
    attributes: {},
    nodeSvgShape: {
      shape: 'circle',
      shapeProps: {
        r: 20,
        fill: isRoot ? '#3b82f6' : (childrenNames.length === 0 ? '#10b981' : '#6366f1'),
        stroke: '#ffffff',
        strokeWidth: 2,
        className: 'transition-all duration-300'
      },
    },
  };

  // Give root nodes a distinct glowing stroke using tailwind logic via custom styling in CSS, 
  // but here we can just use SVG filters or direct colors
  if (isRoot && !hasCycle) {
    d3Node.nodeSvgShape.shapeProps.stroke = '#93c5fd';
    d3Node.nodeSvgShape.shapeProps.strokeWidth = 4;
  }

  if (hasCycle && isRoot) {
    d3Node.nodeSvgShape.shapeProps.fill = '#ef4444';
    d3Node.nodeSvgShape.shapeProps.stroke = '#fca5a5';
    d3Node.nodeSvgShape.shapeProps.strokeWidth = 4;
    d3Node.attributes.cycle = 'detected';
  }

  if (childrenNames.length > 0) {
    d3Node.children = childrenNames.map(childName => 
      transformToD3Tree(treeObj[childName], childName, false, false)
    );
  }

  return d3Node;
};

const TreeView = ({ data }) => {
  const [translate, setTranslate] = useState({ x: 300, y: 100 });

  const containerRef = useCallback((containerElem) => {
    if (containerElem !== null) {
      const { width } = containerElem.getBoundingClientRect();
      setTranslate({ x: width / 2, y: 60 });
    }
  }, []);

  if (!data || !data.hierarchies || data.hierarchies.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-muted-foreground p-8">
        No valid trees available to render.
      </div>
    );
  }

  let treeData;
  if (data.hierarchies.length === 1) {
    const h = data.hierarchies[0];
    treeData = transformToD3Tree(h.tree[h.root] || {}, h.root, true, h.has_cycle);
  } else {
    treeData = {
      name: 'Forest',
      nodeSvgShape: { shapeProps: { r: 15, fill: '#64748b', stroke: '#cbd5e1', strokeWidth: 2 } },
      children: data.hierarchies.map(h => transformToD3Tree(h.tree[h.root] || {}, h.root, true, h.has_cycle))
    };
  }

  return (
    <div className="absolute inset-0 flex flex-col">
      {/* Legend */}
      <div className="absolute top-4 left-4 z-10 glass-card bg-background/80 p-3 flex flex-col gap-2 text-xs font-medium text-muted-foreground shadow-sm">
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-blue-300"></span> Root Node</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-indigo-500"></span> Intermediate</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Leaf Node</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500 ring-2 ring-red-300"></span> Cycle Detected</div>
      </div>
      
      <div className="flex-1 w-full h-full" ref={containerRef}>
        <Tree
          data={treeData}
          orientation="vertical"
          pathFunc="step"
          translate={translate}
          nodeSize={{ x: 140, y: 100 }}
          separation={{ siblings: 1.2, nonSiblings: 1.5 }}
          zoomable={true}
          collapsible={true}
          transitionDuration={500}
        />
      </div>
    </div>
  );
};

export default TreeView;
