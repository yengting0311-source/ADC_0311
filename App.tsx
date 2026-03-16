import React, { useState, useEffect, useCallback } from 'react';
import { LEVELS } from './levels';
import GateNode from './components/GateNode';
import Wire from './components/Wire';
import LevelOverlay from './components/LevelOverlay';
import LevelSelect from './components/LevelSelect';
import TruthTableDisplay from './components/TruthTableDisplay';
import ManualModal from './components/ManualModal';
import MainMenu from './components/MainMenu';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import { useViewport } from './hooks/useViewport';
import { useCircuit } from './hooks/useCircuit';
import { useSimulation } from './hooks/useSimulation';

const App: React.FC = () => {
  const [view, setView] = useState<'menu' | 'game'>('menu');
  const [levelIndex, setLevelIndex] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  
  // UI States
  const [showLevelMenu, setShowLevelMenu] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showManual, setShowManual] = useState(false);
  
  const currentLevel = LEVELS[levelIndex];
  const isSandbox = currentLevel.id === 99;

  // Hooks
  const { 
    viewport, containerRef, isPanning, toWorld, 
    handleWheel, startPan, movePan, endPan, zoomStep, resetViewport 
  } = useViewport();

  const {
    nodes, connections, setNodes, setConnections,
    resetLevel, handleAddGate, handleToggleSwitch, 
    handleDeleteNode, handleDeleteConnection,
    handleNodeMouseDown, handleGlobalMove, handleGlobalUp,
    handleWireStart, handleWireEnd, handleTouchDropWire,
    renderTempWire
  } = useCircuit(currentLevel, isSandbox, toWorld);

  const {
    status: simulationStatus,
    verifyingRowIndex,
    runVerification,
    resetSimulation
  } = useSimulation(currentLevel, nodes, connections, setNodes, setConnections, isSandbox);

  // Initialize/Reset Level
  useEffect(() => {
    if (view === 'game') {
        resetLevel(resetViewport);
        resetSimulation();
        setShowManual(false);
    }
  }, [levelIndex, view, resetLevel]); // Dependencies controlled

  // --- Interaction Handlers ---

  const handleGlobalMouseMove = useCallback((e: MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? (e as React.TouchEvent).touches[0].clientY : (e as MouseEvent).clientY;

    if (isPanning) {
        movePan(clientX, clientY);
    } else {
        handleGlobalMove(clientX, clientY);
    }
  }, [isPanning, movePan, handleGlobalMove]);

  const handleGlobalMouseUp = () => {
    endPan();
    handleGlobalUp();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    // Check for drop-wiring
    const touch = e.changedTouches[0];
    handleTouchDropWire(touch.clientX, touch.clientY);

    endPan();
    handleGlobalUp();
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleGlobalMouseMove as any);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove as any);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [handleGlobalMouseMove]);

  const handleNextLevel = () => {
    if (levelIndex < LEVELS.length - 1) {
        setLevelIndex(prev => prev + 1);
    } else {
        setShowLevelMenu(true);
    }
  };

  // --- Render ---

  if (view === 'menu') {
      return (
          <MainMenu 
            showTranslations={showTranslations}
            onStartCampaign={() => { setLevelIndex(0); setView('game'); }}
            onStartSandbox={() => { 
                const sandboxIdx = LEVELS.findIndex(l => l.id === 99);
                setLevelIndex(sandboxIdx); 
                setView('game'); 
            }}
          />
      );
  }

  const tempWirePath = renderTempWire();

  return (
    <div className="w-full h-screen bg-[#0f172a] text-white flex flex-col font-mono overflow-hidden"
        onTouchMove={handleGlobalMouseMove}
        onTouchEnd={handleTouchEnd}
    >
      <Toolbar 
        level={currentLevel}
        isSandbox={isSandbox}
        showTranslations={showTranslations}
        simulationStatus={simulationStatus}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onHome={() => setView('menu')}
        onLevelMenu={() => setShowLevelMenu(true)}
        onManual={() => setShowManual(true)}
        onToggleTranslate={() => setShowTranslations(!showTranslations)}
        onVerify={() => runVerification(completedLevels, setCompletedLevels)}
        onReset={resetSimulation}
        onClearBoard={() => { if(confirm('Clear all?')) resetLevel(resetViewport); }}
        onNextLevel={handleNextLevel}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar 
            isOpen={isSidebarOpen}
            level={currentLevel}
            isSandbox={isSandbox}
            showTranslations={showTranslations}
            onAddGate={(type) => {
                if(containerRef.current) {
                    handleAddGate(type, containerRef.current.getBoundingClientRect());
                }
            }}
        />

        {/* Canvas */}
        <div 
            ref={containerRef}
            className="flex-1 relative overflow-hidden bg-logic-bg cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => startPan(e.clientX, e.clientY)}
            onWheel={handleWheel}
        >
            <div 
                id="world"
                style={{ 
                    transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`,
                    transformOrigin: '0 0',
                    width: '100%',
                    height: '100%',
                    position: 'absolute',
                    top: 0, left: 0
                }}
            >
                <div className="infinite-grid" />

                <svg className="absolute overflow-visible pointer-events-none z-0" style={{ left: 0, top: 0 }}>
                    {connections.map(conn => (
                        <Wire key={conn.id} connection={conn} nodes={nodes} onDelete={handleDeleteConnection} />
                    ))}
                    {tempWirePath && (
                         <path d={tempWirePath} stroke="#4ade80" strokeWidth="4" strokeDasharray="5,5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 pointer-events-none" />
                    )}
                </svg>

                {nodes.map(node => (
                    <GateNode 
                        key={node.id} 
                        node={node} 
                        isSandbox={isSandbox}
                        onMouseDown={handleNodeMouseDown}
                        onTouchStart={handleNodeMouseDown} // Reuse logic for touch start
                        onInputMouseUp={(e, nid, idx) => handleWireEnd(nid, idx)}
                        onOutputMouseDown={(e, nid, idx) => handleWireStart(nid, idx, e.clientX, e.clientY)}
                        onOutputTouchStart={(e, nid, idx) => handleWireStart(nid, idx, e.touches[0].clientX, e.touches[0].clientY)}
                        onToggleSwitch={(nid) => handleToggleSwitch(nid, simulationStatus === 'running')}
                        onDelete={handleDeleteNode}
                    />
                ))}
            </div>

            <LevelOverlay 
                level={currentLevel} 
                status={simulationStatus}
                showTranslations={showTranslations}
                onNextLevel={handleNextLevel}
                onRetry={() => resetLevel(resetViewport)}
            />

            {!isSandbox && (
                <TruthTableDisplay 
                    level={currentLevel}
                    showTranslations={showTranslations}
                    activeRowIndex={verifyingRowIndex}
                    status={simulationStatus}
                    onPlay={() => runVerification(completedLevels, setCompletedLevels)}
                />
            )}
            
            {showManual && currentLevel.manual && (
                <ManualModal 
                    manual={currentLevel.manual} 
                    showTranslations={showTranslations} 
                    onClose={() => setShowManual(false)} 
                />
            )}

            <div className="absolute bottom-4 right-4 z-30 flex flex-col gap-2">
                <button onClick={() => zoomStep(0.2)} className="w-10 h-10 bg-slate-800 border border-slate-600 rounded text-white hover:bg-slate-700 font-bold">+</button>
                <button onClick={resetViewport} className="w-10 h-10 bg-slate-800 border border-slate-600 rounded text-xs text-gray-300 hover:bg-slate-700">1:1</button>
                <button onClick={() => zoomStep(-0.2)} className="w-10 h-10 bg-slate-800 border border-slate-600 rounded text-white hover:bg-slate-700 font-bold">-</button>
            </div>

            {showLevelMenu && (
                <LevelSelect 
                    levels={LEVELS}
                    completedLevels={completedLevels}
                    currentLevelId={currentLevel.id}
                    showTranslations={showTranslations}
                    onSelectLevel={(idx) => setLevelIndex(idx)}
                    onClose={() => setShowLevelMenu(false)}
                />
            )}
        </div>
      </div>
    </div>
  );
};

export default App;