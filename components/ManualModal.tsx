import React, { useState } from 'react';
import { ManualPage } from '../types';
import ManualDiagram from './ManualDiagram';

interface ManualModalProps {
  manual: ManualPage[];
  showTranslations: boolean;
  onClose: () => void;
}

const ManualModal: React.FC<ManualModalProps> = ({ manual, showTranslations, onClose }) => {
  const [pageIndex, setPageIndex] = useState(0);
  const currentPage = manual[pageIndex];

  if (!currentPage) return null;

  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[60] animate-fade-in p-4" onClick={onClose}>
      <div 
        className="bg-slate-900 border-2 border-cyan-500/50 w-full max-w-2xl max-h-[90vh] rounded-lg shadow-[0_0_30px_rgba(6,182,212,0.2)] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header - Technical Style */}
        <div className="bg-slate-950 border-b border-cyan-900 p-4 flex justify-between items-center relative overflow-hidden">
            {/* Decorative Scanlines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none"></div>
            
            <div className="flex flex-col">
                <h2 className="text-xl font-mono font-bold text-cyan-400 tracking-wider">
                    ARCHITECT_MANUAL
                </h2>
                <span className="text-xs text-cyan-700 uppercase">Page {pageIndex + 1} of {manual.length} // {currentPage.title}</span>
            </div>
            
            <button onClick={onClose} className="text-cyan-500 hover:text-cyan-200 z-10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-900">
            {/* Diagram Area */}
            {currentPage.diagramId && (
                <div className="mb-6 shadow-lg">
                    <ManualDiagram diagramId={currentPage.diagramId} />
                </div>
            )}

            {/* Text Content */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-l-4 border-cyan-500 pl-3">
                    {showTranslations && currentPage.title_zh ? currentPage.title_zh : currentPage.title}
                </h3>
                
                <div className="text-slate-300 leading-relaxed text-sm md:text-base font-mono space-y-4">
                    <p>{currentPage.text}</p>
                    {showTranslations && currentPage.text_zh && (
                        <p className="text-slate-400 italic pt-2 border-t border-slate-800">{currentPage.text_zh}</p>
                    )}
                </div>
            </div>
        </div>

        {/* Footer Navigation */}
        {manual.length > 1 && (
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-between items-center">
                <button 
                    onClick={() => setPageIndex(Math.max(0, pageIndex - 1))}
                    disabled={pageIndex === 0}
                    className="px-4 py-2 rounded border border-cyan-900 text-cyan-500 hover:bg-cyan-900/20 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    &lt; PREV
                </button>
                <div className="flex gap-1">
                    {manual.map((_, idx) => (
                        <div key={idx} className={`w-2 h-2 rounded-full ${idx === pageIndex ? 'bg-cyan-500' : 'bg-slate-700'}`} />
                    ))}
                </div>
                <button 
                    onClick={() => setPageIndex(Math.min(manual.length - 1, pageIndex + 1))}
                    disabled={pageIndex === manual.length - 1}
                    className="px-4 py-2 rounded border border-cyan-900 text-cyan-500 hover:bg-cyan-900/20 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    NEXT &gt;
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default ManualModal;
