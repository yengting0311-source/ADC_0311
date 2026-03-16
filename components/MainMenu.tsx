import React from 'react';

interface MainMenuProps {
  onStartCampaign: () => void;
  onStartSandbox: () => void;
  showTranslations: boolean;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStartCampaign, onStartSandbox, showTranslations }) => {
  return (
    <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center overflow-hidden font-mono">
      {/* Moving Background Grid */}
      <div className="menu-grid-bg opacity-30 pointer-events-none"></div>
      
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>

      {/* Title */}
      <div className="z-10 text-center mb-16 animate-slide-up">
        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 animate-glow tracking-tighter mb-4">
          LOGIC ARCHITECT
        </h1>
        <p className="text-slate-400 text-lg md:text-xl tracking-[0.5em] uppercase">
          {showTranslations ? '數位電路模擬器' : 'Digital Circuit Simulator'}
        </p>
      </div>

      {/* Menu Options */}
      <div className="z-10 flex flex-col md:flex-row gap-8 animate-fade-in delay-300">
        <button 
          onClick={onStartCampaign}
          className="group relative w-80 h-48 bg-slate-900/50 border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:-translate-y-2 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-transparent group-hover:opacity-100 opacity-0 transition-opacity"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <div className="p-8 h-full flex flex-col justify-between items-start text-left">
            <div>
              <h2 className="text-2xl font-bold text-white group-hover:text-cyan-400">
                {showTranslations ? '戰役模式' : 'CAMPAIGN'}
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                {showTranslations ? '從零開始學習，掌握所有邏輯閘與架構。' : 'Learn from scratch. Master logic gates and architecture.'}
              </p>
            </div>
            <div className="text-cyan-600 font-bold text-sm">
                SYSTEM.INIT() &gt;_
            </div>
          </div>
        </button>

        <button 
          onClick={onStartSandbox}
          className="group relative w-80 h-48 bg-slate-900/50 border border-slate-700 rounded-xl overflow-hidden hover:border-indigo-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:-translate-y-2 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-transparent group-hover:opacity-100 opacity-0 transition-opacity"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

          <div className="p-8 h-full flex flex-col justify-between items-start text-left">
             <div>
              <h2 className="text-2xl font-bold text-white group-hover:text-indigo-400">
                {showTranslations ? '沙盒模式' : 'SANDBOX'}
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                {showTranslations ? '無限資源，自由建造你的電路實驗。' : 'Unlimited resources. Build whatever you want.'}
              </p>
            </div>
            <div className="text-indigo-600 font-bold text-sm">
                MODE.CREATIVE &gt;_
            </div>
          </div>
        </button>
      </div>

      <div className="absolute bottom-8 text-slate-600 text-xs z-10">
        VERSION 1.0.0 // SYSTEM READY
      </div>
    </div>
  );
};

export default MainMenu;
