import React from 'react';
import { GateType, Level } from '../types';
import { GATE_CONFIG } from '../constants';

interface SidebarProps {
    isOpen: boolean;
    level: Level;
    isSandbox: boolean;
    showTranslations: boolean;
    onAddGate: (type: GateType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, level, isSandbox, showTranslations, onAddGate }) => {
    const COMPONENT_CATEGORIES = {
        'I/O': [GateType.INPUT, GateType.OUTPUT],
        'Basic Gates': [GateType.AND, GateType.OR, GateType.NOT, GateType.XOR, GateType.NAND],
        'Modules': [GateType.HALF_ADDER, GateType.FULL_ADDER]
    };
    
    const CATEGORY_TRANSLATIONS: Record<string, string> = {
        'I/O': '輸入/輸出',
        'Basic Gates': '基本邏輯閘',
        'Modules': '模組'
    };

    return (
        <div className={`${isOpen ? 'w-64 p-4' : 'w-0 p-0'} bg-slate-900 border-r border-slate-700 flex flex-col gap-4 z-20 shadow-xl transition-all duration-300 overflow-y-auto custom-scrollbar`}>
          <div className={`${!isOpen && 'hidden'}`}>
            <h3 className="text-gray-400 text-sm uppercase tracking-wider font-bold mb-4">
                {showTranslations ? '元件 (Components)' : 'Components'}
            </h3>
            
            <div className="space-y-6">
                {Object.entries(COMPONENT_CATEGORIES).map(([category, types]) => {
                    const availableInLevel = types.filter(type => level.availableGates.includes(type));
                    
                    // Input/Output only draggable in Sandbox
                    const renderableTypes = availableInLevel.filter(type => {
                        if (type === GateType.INPUT || type === GateType.OUTPUT) {
                            return isSandbox;
                        }
                        return true;
                    });

                    if (renderableTypes.length === 0) return null;

                    return (
                        <div key={category}>
                             <h4 className="text-xs font-bold text-slate-500 mb-2 border-b border-slate-700 pb-1">
                                {showTranslations ? CATEGORY_TRANSLATIONS[category] : category}
                             </h4>
                             <div className="grid grid-cols-2 gap-3">
                                {renderableTypes.map(type => {
                                    const config = GATE_CONFIG[type];
                                    return (
                                        <button
                                            key={type}
                                            onClick={() => onAddGate(type)}
                                            className={`p-3 rounded border border-slate-600 bg-slate-800 hover:border-white hover:bg-slate-700 transition-all flex flex-col items-center gap-2 group`}
                                        >
                                            <div className={`w-8 h-6 border-2 ${config.color} rounded flex items-center justify-center text-[10px] font-bold`}>
                                                {config.symbol}
                                            </div>
                                            <span className="text-xs text-gray-300 group-hover:text-white">{type}</span>
                                        </button>
                                    )
                                })}
                             </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="mt-8 p-3 bg-slate-800 rounded text-xs text-slate-400">
                <p className="mb-1">{showTranslations ? '操作:' : 'Controls:'}</p>
                <ul className="list-disc list-inside space-y-1">
                    {showTranslations ? (
                    <>
                        <li>左鍵/觸控: 拖曳元件</li>
                        <li>背景拖曳: 移動視角</li>
                        <li>滾輪: 縮放</li>
                        <li>右鍵/長按: 刪除</li>
                    </>
                    ) : (
                    <>
                        <li>Drag Nodes/Wires</li>
                        <li>Drag BG to Pan</li>
                        <li>Scroll to Zoom</li>
                        <li>Right Click/Hold: Delete</li>
                    </>
                    )}
                </ul>
            </div>
          </div>
        </div>
    );
};

export default Sidebar;