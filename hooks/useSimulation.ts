import { useState, useEffect } from 'react';
import { NodeData, Connection, Level, GateType, SimulationStatus } from '../types';
import { simulateCircuit } from '../services/circuitLogic';

export const useSimulation = (
    level: Level, 
    nodes: NodeData[], 
    connections: Connection[], 
    setNodes: (nodes: NodeData[]) => void, 
    setConnections: (conns: Connection[]) => void,
    isSandbox: boolean
) => {
    const [status, setStatus] = useState<SimulationStatus>('idle');
    const [verifyingRowIndex, setVerifyingRowIndex] = useState<number>(-1);

    // Continuous Simulation Tick
    useEffect(() => {
        if (status === 'running') return; // Handled by verification loop manually

        const tick = () => {
            const result = simulateCircuit(nodes, connections);
            let hasChanges = false;
            
            // Simple check to avoid setting state if nothing changed (optimization)
            if (JSON.stringify(result.nodes) !== JSON.stringify(nodes) || 
                JSON.stringify(result.connections) !== JSON.stringify(connections)) {
                setNodes(result.nodes);
                setConnections(result.connections);
            }
        };

        const interval = setInterval(tick, 100);
        return () => clearInterval(interval);
    }, [nodes, connections, status, setNodes, setConnections]);

    const runVerification = async (completedLevels: number[], setCompletedLevels: (ids: number[]) => void) => {
        if (status === 'running' || isSandbox) return;
        
        setStatus('running');
        setVerifyingRowIndex(-1);
        
        const inputNodes = nodes.filter(n => n.type === GateType.INPUT);
        const outputNodes = nodes.filter(n => n.type === GateType.OUTPUT);
        
        // Sort by Y position to match visual order with Truth Table order
        inputNodes.sort((a,b) => a.position.y - b.position.y);
        outputNodes.sort((a,b) => a.position.y - b.position.y);

        let currentSimNodes = [...nodes];
        let currentSimConnections = [...connections];

        for (let i = 0; i < level.truthTable.length; i++) {
            setVerifyingRowIndex(i);
            const testCase = level.truthTable[i];

            // Set inputs
            currentSimNodes = currentSimNodes.map(n => {
                const index = inputNodes.findIndex(inp => inp.id === n.id);
                if (index !== -1) {
                    return { ...n, state: testCase.inputs[index] };
                }
                return n;
            });

            // Update UI
            setNodes(currentSimNodes);
            await new Promise(r => setTimeout(r, 600)); // Visual delay

            // Run simulation steps to stabilize
            for(let t=0; t<20; t++) {
                 const res = simulateCircuit(currentSimNodes, currentSimConnections);
                 currentSimNodes = res.nodes;
                 currentSimConnections = res.connections;
            }

            setNodes(currentSimNodes);
            setConnections(currentSimConnections);

            // Check outputs
            const casePassed = testCase.outputs.every((expectedVal, idx) => {
                const outNodeId = outputNodes[idx]?.id;
                const simOutNode = currentSimNodes.find(n => n.id === outNodeId);
                return simOutNode ? simOutNode.state === expectedVal : false;
            });

            if (!casePassed) {
                setStatus('failed');
                return; 
            }
        }

        setStatus('success');
        setVerifyingRowIndex(level.truthTable.length); 
        setCompletedLevels(Array.from(new Set([...completedLevels, level.id])));
    };

    const resetSimulation = () => {
        setStatus('idle');
        setVerifyingRowIndex(-1);
    }

    return {
        status,
        verifyingRowIndex,
        runVerification,
        resetSimulation
    };
};