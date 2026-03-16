import React from 'react';
import { Level, SimulationStatus } from '../types';

interface ToolbarProps {
    level: Level;
    isSandbox: boolean;
    showTranslations: boolean;
    simulationStatus: SimulationStatus;
    onToggleSidebar: () => void;
    onHome: () => void;
    onLevelMenu: () => void;
    onManual: () => void;
    onToggleTranslate: () => void;
    onVerify: () => void;
    onReset: () => void; // Reset Simulation state (Edit)
    onClearBoard: () => void; // Sandbox clear
    onNextLevel: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
    level, isSandbox, showTranslations, simulationStatus,
    onToggleSidebar, onHome, onLevelMenu, onManual, onToggleTranslate, onVerify, onReset, onClearBoard, onNextLevel
}) => {
    return (
      <div className="h-16 border-b border-slate-700 bg-slate-900 flex items-center justify-between px-4 z-20 shrink-0">
        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={onHome} className="p-2 text-slate-400 hover:text-white border border-slate-600 rounded bg-slate-800" title="Home">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
             </svg>
          </button>
          
          <button onClick={onToggleSidebar} className="p-2 text-slate-400 hover:text-white border border-slate-600 rounded bg-slate-800">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
             </svg>
          </button>

          <button onClick={onLevelMenu} className="flex items-center gap-2 px-3 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded transition-colors group">
            <span className="text-sm text-gray-400 group-hover:text-white max-w-[120px] md:max-w-none truncate">
               {isSandbox ? (showTranslations ? '沙盒' : 'Sandbox') : `Lvl ${level.id}: ${showTranslations && level.name_zh ? level.name_zh : level.name}`}
            </span>
          </button>
          
          {level.manual && (
             <button onClick={onManual} className="flex items-center gap-2 px-3 py-1 bg-cyan-900/50 hover:bg-cyan-800 border border-cyan-700 rounded transition-colors text-cyan-400 animate-pulse-slow">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span className="hidden md:inline text-xs font-bold">{showTranslations ? '手冊 (Manual)' : 'Manual'}</span>
             </button>
          )}
        </div>

        <div className="flex gap-2 md:gap-4">
            <button onClick={onToggleTranslate} className="text-xs md:text-sm px-2 py-1 bg-slate-800 border border-slate-600 rounded text-slate-300 hover:text-white hover:bg-slate-700">
              {showTranslations ? '中/En' : 'En/中'}
            </button>
            
            {!isSandbox && (
              <button 
                  onClick={() => {
                      if (simulationStatus === 'success') onNextLevel();
                      else if (simulationStatus === 'failed') onReset();
                      else onVerify();
                  }}
                  disabled={simulationStatus === 'running'}
                  className={`px-3 md:px-6 py-2 rounded shadow transition-all font-bold text-white text-xs md:text-sm whitespace-nowrap
                      ${simulationStatus === 'running' ? 'bg-gray-600 cursor-not-allowed' : 
                        simulationStatus === 'failed' ? 'bg-orange-600 hover:bg-orange-500' :
                        simulationStatus === 'success' ? 'bg-blue-600 hover:bg-blue-500 animate-pulse' :
                        'bg-green-600 hover:bg-green-500'
                      }
                  `}
              >
                  {simulationStatus === 'running' ? 'Running...' :
                   simulationStatus === 'failed' ? (showTranslations ? '編輯 (Edit)' : 'Edit') :
                   simulationStatus === 'success' ? (showTranslations ? '下一關 (Next Level)' : 'Next Level >>') :
                   (showTranslations ? '驗證 (Verify)' : 'Verify')}
              </button>
            )}
            
            {isSandbox && (
                <button onClick={onClearBoard} className="px-3 md:px-6 py-2 rounded shadow transition-all font-bold text-white text-xs md:text-sm whitespace-nowrap bg-red-800 hover:bg-red-700">
                    {showTranslations ? '清除 (Clear)' : 'Clear Board'}
                </button>
            )}
        </div>
      </div>
    );
};

export default Toolbar;