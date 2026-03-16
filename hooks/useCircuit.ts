import { useState, useCallback } from 'react';
import { NodeData, Connection, GateType, Position, Level } from '../types';
import { GATE_CONFIG } from '../constants';

// Simple ID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const useCircuit = (level: Level, isSandbox: boolean, toWorld: (x: number, y: number) => Position) => {
  const [nodes, setNodes] = useState<NodeData[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });
  const [drawingWire, setDrawingWire] = useState<{ sourceNodeId: string; sourcePin: number; currentPos: Position } | null>(null);

  const resetLevel = useCallback((viewportReset?: () => void) => {
    const initialNodes: NodeData[] = [];
    if (viewportReset) viewportReset();

    // In Sandbox, we start empty. In Campaign, we place fixed Inputs/Outputs.
    for (let i = 0; i < level.inputs; i++) {
      initialNodes.push({
        id: generateId(),
        type: GateType.INPUT,
        position: { x: 100, y: 150 + i * 120 },
        state: false,
        inputs: [],
        outputs: [false],
        label: `IN ${i}`
      });
    }

    for (let i = 0; i < level.outputs; i++) {
      initialNodes.push({
        id: generateId(),
        type: GateType.OUTPUT,
        position: { x: 800, y: 150 + i * 120 },
        state: false,
        inputs: [false],
        outputs: [],
        label: `OUT ${i}`
      });
    }

    setNodes(initialNodes);
    setConnections([]);
    setDraggingNodeId(null);
    setDrawingWire(null);
  }, [level]);

  // --- Actions ---

  const handleAddGate = (type: GateType, viewportRect: DOMRect) => {
    const centerX = viewportRect.width / 2;
    const centerY = viewportRect.height / 2;
    const worldPos = toWorld(viewportRect.left + centerX, viewportRect.top + centerY);

    const newNode: NodeData = {
      id: generateId(),
      type,
      position: { x: worldPos.x - 40, y: worldPos.y - 30 },
      state: false,
      inputs: [],
      outputs: [false],
    };
    setNodes(prev => [...prev, newNode]);
  };

  const handleToggleSwitch = (nodeId: string, isSimulating: boolean) => {
    if (isSimulating) return;
    setNodes(prev => prev.map(n => n.id === nodeId ? { ...n, state: !n.state } : n));
  };

  const handleDeleteNode = (nodeId: string) => {
    if (draggingNodeId === nodeId) setDraggingNodeId(null);
    setConnections(prev => prev.filter(c => c.sourceNodeId !== nodeId && c.targetNodeId !== nodeId));
    setNodes(prev => prev.filter(n => n.id !== nodeId));
  };

  const handleDeleteConnection = (id: string) => {
    setConnections(prev => prev.filter(c => c.id !== id));
  };

  // --- Interaction Handlers ---

  const handleNodeMouseDown = (e: React.MouseEvent | React.TouchEvent, nodeId: string) => {
    // Only handle left click or touch
    if ('button' in e && e.button !== 0) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const node = nodes.find(n => n.id === nodeId);
    if (node) {
      setDraggingNodeId(nodeId);
      const worldMouse = toWorld(clientX, clientY);
      setDragOffset({
        x: worldMouse.x - node.position.x,
        y: worldMouse.y - node.position.y
      });
    }
  };

  const handleGlobalMove = (clientX: number, clientY: number) => {
    if (draggingNodeId) {
      const worldPos = toWorld(clientX, clientY);
      setNodes(prev => prev.map(n => {
        if (n.id === draggingNodeId) {
          return {
            ...n,
            position: {
              x: worldPos.x - dragOffset.x,
              y: worldPos.y - dragOffset.y
            }
          };
        }
        return n;
      }));
    }
    
    if (drawingWire) {
      const worldPos = toWorld(clientX, clientY);
      setDrawingWire(prev => prev ? { ...prev, currentPos: worldPos } : null);
    }
  };

  const handleGlobalUp = () => {
    setDraggingNodeId(null);
    setDrawingWire(null);
  };

  const handleWireStart = (nodeId: string, index: number, clientX: number, clientY: number) => {
    const worldPos = toWorld(clientX, clientY);
    setDrawingWire({
      sourceNodeId: nodeId,
      sourcePin: index,
      currentPos: worldPos
    });
  };

  const handleWireEnd = (targetNodeId: string, targetPinIndex: number) => {
    if (drawingWire) {
      if (drawingWire.sourceNodeId === targetNodeId) return;

      const newConnection: Connection = {
        id: generateId(),
        sourceNodeId: drawingWire.sourceNodeId,
        sourcePinIndex: drawingWire.sourcePin,
        targetNodeId: targetNodeId,
        targetPinIndex: targetPinIndex,
        state: false
      };
      
      // Remove existing connection to this specific input pin if any (single wire per input)
      setConnections(prev => {
        const filtered = prev.filter(c => !(c.targetNodeId === targetNodeId && c.targetPinIndex === targetPinIndex));
        return [...filtered, newConnection];
      });
      
      setDrawingWire(null);
    }
  };

  // Helper for touch "drop" detection
  const handleTouchDropWire = (clientX: number, clientY: number) => {
    if (drawingWire) {
      const target = document.elementFromPoint(clientX, clientY);
      const pinEl = target?.closest('[data-pin-type="input"]');
      if (pinEl) {
        const nodeId = pinEl.getAttribute('data-node-id');
        const pinIndex = parseInt(pinEl.getAttribute('data-pin-index') || '0');
        if (nodeId) handleWireEnd(nodeId, pinIndex);
      }
      setDrawingWire(null);
    }
  };

  // --- Rendering Helpers ---

  const renderTempWire = () => {
    if (!drawingWire) return null;
    const sourceNode = nodes.find(n => n.id === drawingWire.sourceNodeId);
    if (!sourceNode) return null;
    
    const config = GATE_CONFIG[sourceNode.type];
    const percentage = (drawingWire.sourcePin + 1) / (config.outputs + 1);
    
    const startX = sourceNode.position.x + 80;
    const startY = sourceNode.position.y + (60 * percentage);
    const start = { x: startX, y: startY };
    const end = drawingWire.currentPos;

    // Manhattan Routing
    let midX = (start.x + end.x) / 2;
    if (end.x < start.x + 20) midX = start.x + 40;

    const pathData = `M ${start.x} ${start.y} L ${midX} ${start.y} L ${midX} ${end.y} L ${end.x} ${end.y}`;

    return pathData;
  };

  return {
    nodes,
    connections,
    setNodes,
    setConnections,
    resetLevel,
    handleAddGate,
    handleToggleSwitch,
    handleDeleteNode,
    handleDeleteConnection,
    handleNodeMouseDown,
    handleGlobalMove,
    handleGlobalUp,
    handleWireStart,
    handleWireEnd,
    handleTouchDropWire,
    renderTempWire,
    drawingWire
  };
};