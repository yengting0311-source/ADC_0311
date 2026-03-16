import React from 'react';
import { Connection, NodeData, Position } from '../types';
import { GATE_CONFIG } from '../constants';

interface WireProps {
  connection: Connection;
  nodes: NodeData[];
  onDelete?: (id: string) => void;
}

// Helper to calculate pin position relative to the canvas
const getPinPosition = (node: NodeData, pinIndex: number, isInput: boolean): Position => {
  const config = GATE_CONFIG[node.type];
  const count = isInput ? config.inputs : config.outputs;
  const percentage = (pinIndex + 1) / (count + 1);
  
  const width = 80; // Must match GateNode width
  const height = 60; // Must match GateNode height

  return {
    x: node.position.x + (isInput ? 0 : width),
    y: node.position.y + (height * percentage)
  };
};

const Wire: React.FC<WireProps> = ({ connection, nodes, onDelete }) => {
  const sourceNode = nodes.find(n => n.id === connection.sourceNodeId);
  const targetNode = nodes.find(n => n.id === connection.targetNodeId);

  if (!sourceNode || !targetNode) return null;

  const start = getPinPosition(sourceNode, connection.sourcePinIndex, false);
  const end = getPinPosition(targetNode, connection.targetPinIndex, true);

  // Manhattan Routing (Orthogonal Lines)
  // Logic: Move Horizontal (X) -> Turn Vertical (Y) -> Move Horizontal (X)
  
  // Calculate a stable pseudo-random offset based on the connection ID
  // This prevents wires from perfectly overlapping when they share paths (bundling)
  const idCharSum = connection.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const nudge = (idCharSum % 7) * 4; // 0, 4, 8, 12, 16, 20, 24 pixels

  let midX = (start.x + end.x) / 2;

  // Check for loopback (Target is to the left of Source)
  if (end.x < start.x + 20) {
      // Loopback Strategy:
      // Push the wire out to the right, then go up/down, then back left.
      // We separate "Upward" and "Downward" loopbacks into different "lanes" to avoid
      // overlapping vertical segments in cross-coupled latches (SR Latch).
      
      const isGoingDown = end.y > start.y;
      const directionOffset = isGoingDown ? 30 : 0; // Downward wires go wider
      
      midX = start.x + 40 + directionOffset + nudge;
  } else {
      // Forward Strategy:
      // Standard midpoint, but add the nudge to separate fanned-out wires
      // We center the nudge range so it doesn't always drift right
      midX += (nudge - 12); 
  }

  // Path Construction
  // M (Start) -> L (Mid X, Start Y) -> L (Mid X, End Y) -> L (End X, End Y)
  const pathData = `M ${start.x} ${start.y} L ${midX} ${start.y} L ${midX} ${end.y} L ${end.x} ${end.y}`;

  // Determine wire color/style
  const strokeColor = connection.state ? "#4ade80" : "#334155";
  // If active, add a glow effect via drop-shadow in style
  const glowStyle = connection.state ? { filter: 'drop-shadow(0 0 3px #4ade80)' } : {};

  return (
    <g 
      className="group cursor-pointer"
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onDelete && onDelete(connection.id);
      }}
    >
      {/* Invisible thicker path for easier interaction (Hit Area) */}
      <path
        d={pathData}
        stroke="transparent"
        strokeWidth="15"
        fill="none"
      />
      
      {/* Background shadow/outline for visibility against other wires */}
      <path
        d={pathData}
        stroke="#0f172a"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-80"
      />
      
      {/* The actual wire */}
      <path
        d={pathData}
        stroke={strokeColor}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-colors duration-150 group-hover:stroke-yellow-400 group-hover:stroke-[4px]"
        style={{ ...glowStyle }}
      />
      
      {/* Flow Indicator (Optional: Small dot moving if active?) - Keeping simple for now */}
    </g>
  );
};

export default Wire;