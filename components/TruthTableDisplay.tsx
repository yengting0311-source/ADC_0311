import React, { useState, useEffect } from 'react';
import { Level, SimulationStatus } from '../types';

interface TruthTableDisplayProps {
  level: Level;
  showTranslations: boolean;
  activeRowIndex: number;
  status: SimulationStatus;
  onPlay: () => void;
}

const TruthTableDisplay: React.FC<TruthTableDisplayProps> = ({ level, showTranslations, activeRowIndex, status, onPlay }) => {
  const [isMinimized, setIsMinimized] = useState(false);

  // Auto maximize when verification starts
  useEffect(() => {
    if (status === 'running') {
      setIsMinimized(false);
    }
  }, [status]);

  return (
    <div className="absolute bottom-4 left-4 z-30 flex flex-col items-start font-mono text-xs shadow-2xl transition-all">
      <div className="bg-slate-900/95 border border-slate-600 rounded-lg overflow-hidden backdrop-blur-sm transition-all duration-300">
        {/* Header / Toggle Bar */}
        <div 
          className={`bg-slate-800 border-b border-slate-700 px-3 py-2 flex justify-between items-center cursor-pointer hover:bg-slate-700 transition-colors ${status === 'failed' ? 'bg-red-900/50 border-red-500' : ''}`}
          onClick={() => setIsMinimized(!isMinimized)}
        >
          <div className="flex items-center gap-2 font-bold text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${status === 'failed' ? 'text-red-400' : 'text-blue-400'}`} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            <span className={status === 'failed' ? 'text-red-200' : ''}>
              {showTranslations ? '真值表 (Truth Table)' : 'Truth Table'}
              {status === 'failed' && ' - FAILED'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Play Button - Only visible on success */}
            {status === 'success' && (
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onPlay();
                    }}
                    className="p-1 rounded-full bg-green-600 hover:bg-green-500 text-white transition-all shadow-[0_0_10px_rgba(74,222,128,0.5)] hover:scale-110"
                    title={showTranslations ? "重播驗證過程" : "Replay Simulation"}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                </button>
            )}

            <button className="text-gray-400 hover:text-white ml-2">
                {isMinimized ? '▲' : '▼'}
            </button>
          </div>
        </div>

        {/* Table Content */}
        {!isMinimized && (
          <div className="p-1 max-h-[300px] overflow-y-auto custom-scrollbar">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-700 text-gray-400">
                  <th className="px-2 py-2 bg-slate-800/50"></th>
                  {/* Input Headers */}
                  {Array.from({ length: level.inputs }).map((_, i) => (
                    <th key={`h-in-${i}`} className="px-3 py-2 bg-slate-800/50 text-center border-r border-slate-700/50">
                      In {i}
                    </th>
                  ))}
                  {/* Output Headers */}
                  {Array.from({ length: level.outputs }).map((_, i) => (
                    <th key={`h-out-${i}`} className="px-3 py-2 bg-slate-800/50 text-center text-blue-300">
                      Out {i}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {level.truthTable.map((row, rowIndex) => {
                  let rowClass = "border-b border-slate-800/50 last:border-0 transition-colors duration-200 ";
                  let indicator = "";
                  
                  if (activeRowIndex === rowIndex) {
                    if (status === 'failed') {
                        rowClass += "bg-red-900/40 text-red-100";
                        indicator = "❌";
                    } else if (status === 'success') {
                        rowClass += "bg-green-900/30";
                        indicator = "✅";
                    } else {
                        rowClass += "bg-blue-900/40 border-l-4 border-blue-500"; // Active
                        indicator = "▶";
                    }
                  } else if (rowIndex < activeRowIndex || status === 'success') {
                     rowClass += "bg-green-900/10 opacity-70"; // Passed
                     indicator = "✓";
                  } else {
                     rowClass += "hover:bg-slate-800/50"; // Pending
                  }

                  return (
                    <tr key={rowIndex} className={rowClass}>
                      <td className="px-2 py-1 text-center text-[10px] w-6">
                        {indicator}
                      </td>
                      {/* Inputs */}
                      {row.inputs.map((val, i) => (
                        <td key={`r-${rowIndex}-in-${i}`} className="px-3 py-1 text-center border-r border-slate-800/50">
                          <span className={`font-bold ${val ? 'text-green-400' : 'text-gray-600'}`}>
                            {val ? '1' : '0'}
                          </span>
                        </td>
                      ))}
                      {/* Outputs */}
                      {row.outputs.map((val, i) => (
                        <td key={`r-${rowIndex}-out-${i}`} className="px-3 py-1 text-center bg-slate-900/30">
                          <span className={`font-bold ${val ? 'text-green-400' : 'text-gray-600'}`}>
                            {val ? '1' : '0'}
                          </span>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TruthTableDisplay;