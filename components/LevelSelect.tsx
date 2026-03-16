

import React from 'react';
import { Level } from '../types';

interface LevelSelectProps {
  levels: Level[];
  completedLevels: number[];
  currentLevelId: number;
  showTranslations: boolean;
  onSelectLevel: (index: number) => void;
  onClose: () => void;
}

const LevelSelect: React.FC<LevelSelectProps> = ({ 
  levels, 
  completedLevels, 
  currentLevelId, 
  showTranslations,
  onSelectLevel, 
  onClose 
}) => {
  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in" onClick={onClose}>
      <div 
        className="bg-slate-900 border border-slate-700 w-full max-w-4xl max-h-[80vh] rounded-xl shadow-2xl flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950">
          <h2 className="text-2xl font-bold text-white tracking-wider">
             SELECT LEVEL {showTranslations && <span className="text-lg font-normal text-gray-400 ml-2">選擇關卡</span>}
          </h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {levels.map((level, index) => {
            const isCompleted = completedLevels.includes(level.id);
            const isCurrent = level.id === currentLevelId;
            const isSandbox = level.id === 99;
            
            return (
              <button
                key={level.id}
                onClick={() => {
                  onSelectLevel(index);
                  onClose();
                }}
                className={`
                  relative p-4 rounded-lg border-2 text-left transition-all group hover:scale-[1.02]
                  ${isSandbox 
                    ? 'col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-r from-slate-800 to-indigo-900 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
                    : isCurrent 
                      ? 'border-blue-500 bg-slate-800 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                      : 'border-slate-700 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800'
                  }
                `}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`
                    text-xs font-bold px-2 py-1 rounded 
                    ${isSandbox ? 'bg-indigo-500 text-white' : isCurrent ? 'bg-blue-900 text-blue-200' : 'bg-slate-700 text-slate-300'}
                  `}>
                    {isSandbox ? 'CREATIVE' : `Level ${level.id}`}
                  </span>
                  
                  {isCompleted && !isSandbox && (
                    <div className="bg-green-500/20 text-green-400 p-1 rounded-full border border-green-500/50">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                
                <h3 className={`font-bold text-lg mb-0.5 ${isCurrent || isSandbox ? 'text-white' : 'text-slate-200'}`}>
                  {level.name}
                </h3>
                {showTranslations && (
                   <h4 className="text-md font-bold text-slate-300 mb-1">
                      {level.name_zh}
                   </h4>
                )}
                
                <p className="text-sm text-slate-400 line-clamp-2 mt-2">
                  {showTranslations ? level.description_zh : level.description}
                </p>
                
                {/* Goals Indicator */}
                {!isSandbox && (
                    <div className="mt-4 flex gap-2 text-xs text-slate-500 font-mono">
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            In: {level.inputs}
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            Out: {level.outputs}
                        </span>
                    </div>
                )}
                {isSandbox && (
                     <div className="mt-4 flex gap-2 text-xs text-indigo-300 font-mono">
                        <span>∞ Inputs</span>
                        <span>•</span>
                        <span>∞ Outputs</span>
                    </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LevelSelect;