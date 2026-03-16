import React, { useState } from 'react';
import { Level, SimulationStatus } from '../types';
import { getAIHint } from '../services/geminiService';

interface LevelOverlayProps {
  level: Level;
  status: SimulationStatus;
  showTranslations: boolean;
  onNextLevel: () => void;
  onRetry: () => void;
}

const LevelOverlay: React.FC<LevelOverlayProps> = ({ level, status, showTranslations, onNextLevel, onRetry }) => {
  const [hint, setHint] = useState<string>('');
  const [loadingHint, setLoadingHint] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isSuccessDismissed, setIsSuccessDismissed] = useState(false);

  // Reset dismissal when status changes (e.g. re-running verification)
  React.useEffect(() => {
    if (status !== 'success') {
        setIsSuccessDismissed(false);
    }
  }, [status]);

  const handleAskAI = async () => {
    setLoadingHint(true);
    const result = await getAIHint(level, "I'm stuck, can you give me a hint on how to solve this level?");
    setHint(result);
    setLoadingHint(false);
  };

  if (status === 'success' && !isSuccessDismissed) {
    return (
      <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in">
        <div className="bg-slate-800 border-2 border-green-500 p-8 rounded-lg max-w-md text-center shadow-[0_0_20px_rgba(74,222,128,0.3)]">
          <h2 className="text-3xl font-bold text-green-400 mb-2">Level Complete!</h2>
          {showTranslations && <h3 className="text-xl text-green-300 mb-4">關卡完成！</h3>}
          <p className="text-gray-300 mb-6">Simulation verified successfully.</p>
          
          <div className="flex gap-4 justify-center">
              <button
                onClick={() => setIsSuccessDismissed(true)}
                className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-md transition-all border border-slate-600"
              >
                {showTranslations ? '留在本關 (Stay)' : 'Stay Here'}
              </button>
              <button
                onClick={onNextLevel}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-md transition-all transform hover:scale-105 shadow-lg shadow-green-500/50"
              >
                {showTranslations ? '下一關 (Next)' : 'Next Level'}
              </button>
          </div>
        </div>
      </div>
    );
  }

  // If success is dismissed, hide the overlay completely to allow interaction
  if (status === 'success' && isSuccessDismissed) return null;

  // Persistent sidebar instructions
  return (
    <div className={`absolute top-4 right-4 z-40 transition-all duration-300 ${isMinimized ? 'w-auto' : 'w-80'} pointer-events-none`}>
        <div className="bg-slate-800/90 backdrop-blur border border-slate-600 rounded-lg shadow-xl pointer-events-auto flex flex-col">
            <div className="flex justify-between items-center p-3 border-b border-slate-700/50">
               <h3 className="text-sm font-bold text-cyan-400 whitespace-nowrap mr-4">
                  {isMinimized ? `Level ${level.id}` : `Mission: ${level.name}`}
               </h3>
               <button 
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-gray-400 hover:text-white"
               >
                  {isMinimized ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  )}
               </button>
            </div>

            {!isMinimized && (
              <div className="p-4 pt-2">
                {showTranslations && <h4 className="text-md font-bold text-cyan-500 mb-2">{level.name_zh}</h4>}
                
                <p className="text-sm text-gray-300 mt-2">{level.description}</p>
                {showTranslations && <p className="text-sm text-gray-400 mt-1 mb-2">{level.description_zh}</p>}
                
                <div className="mt-3">
                  <p className="text-xs text-yellow-400 font-bold">Goal: {level.goal}</p>
                  {showTranslations && <p className="text-xs text-yellow-500">目標: {level.goal_zh}</p>}
                </div>
                
                {hint && (
                    <div className="bg-slate-900 p-3 rounded mt-3 text-sm text-gray-200 border-l-2 border-purple-500">
                        <span className="font-bold text-purple-400">AI:</span> {hint}
                    </div>
                )}

                <div className="flex gap-2 mt-4">
                    <button 
                        onClick={handleAskAI}
                        disabled={loadingHint}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-xs py-2 rounded text-white disabled:opacity-50"
                    >
                        {loadingHint ? 'Consulting...' : (showTranslations ? 'AI 提示 (Hint)' : 'Ask AI Hint')}
                    </button>
                    <button 
                        onClick={onRetry}
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-xs py-2 rounded text-white"
                    >
                        {showTranslations ? '重置 (Reset)' : 'Reset Board'}
                    </button>
                </div>
              </div>
            )}
        </div>
    </div>
  );
};

export default LevelOverlay;