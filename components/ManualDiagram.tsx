import React from 'react';

interface ManualDiagramProps {
  diagramId: string;
}

const ManualDiagram: React.FC<ManualDiagramProps> = ({ diagramId }) => {
  const strokeColor = "#38bdf8"; // Sky blue
  const highlightColor = "#facc15"; // Yellow
  
  // Reusable gate shapes
  const NandShape = ({ x, y, label }: { x: number, y: number, label?: string }) => (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M0,0 V40 H25 A20,20 0 0,0 25,0 Z" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
      <circle cx="48" cy="20" r="3" fill="none" stroke={strokeColor} strokeWidth="2" />
      {/* Pins */}
      <line x1="-10" y1="10" x2="0" y2="10" stroke={strokeColor} strokeWidth="2" />
      <line x1="-10" y1="30" x2="0" y2="30" stroke={strokeColor} strokeWidth="2" />
      <line x1="51" y1="20" x2="65" y2="20" stroke={strokeColor} strokeWidth="2" />
      {label && <text x="15" y="25" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">{label}</text>}
    </g>
  );

  const AndShape = ({ x, y }: { x: number, y: number }) => (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M0,0 V40 H25 A20,20 0 0,0 25,0 Z" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
      <line x1="-10" y1="10" x2="0" y2="10" stroke={strokeColor} strokeWidth="2" />
      <line x1="-10" y1="30" x2="0" y2="30" stroke={strokeColor} strokeWidth="2" />
      <line x1="45" y1="20" x2="60" y2="20" stroke={strokeColor} strokeWidth="2" />
    </g>
  );

  const renderDiagram = () => {
    switch (diagramId) {
      case 'sr-latch':
        return (
          <svg viewBox="0 0 300 200" className="w-full h-full">
            <text x="150" y="20" fill={highlightColor} textAnchor="middle" fontSize="14" fontWeight="bold">SR Latch (Feedback Loop)</text>
            
            {/* Inputs */}
            <text x="10" y="65" fill="white" fontSize="12">S</text>
            <text x="10" y="145" fill="white" fontSize="12">R</text>

            {/* Top NAND */}
            <NandShape x={60} y={40} />
            {/* Bottom NAND */}
            <NandShape x={60} y={120} />

            {/* Wires */}
            {/* Input Wires */}
            <line x1="20" y1="50" x2="50" y2="50" stroke={strokeColor} strokeWidth="2" />
            <line x1="20" y1="150" x2="50" y2="150" stroke={strokeColor} strokeWidth="2" />

            {/* Feedback Wires (The Cross) */}
            {/* Top Out to Bottom In */}
            <path d="M125,60 L140,60 L140,90 L40,90 L40,130 L50,130" fill="none" stroke={highlightColor} strokeWidth="2" strokeDasharray="4,2" />
            
            {/* Bottom Out to Top In */}
            <path d="M125,140 L150,140 L150,110 L30,110 L30,70 L50,70" fill="none" stroke={highlightColor} strokeWidth="2" strokeDasharray="4,2" />

            {/* Outputs */}
            <line x1="125" y1="60" x2="180" y2="60" stroke={strokeColor} strokeWidth="2" />
            <line x1="125" y1="140" x2="180" y2="140" stroke={strokeColor} strokeWidth="2" />
            
            <text x="190" y="65" fill="white" fontSize="12">Q</text>
            <text x="190" y="145" fill="white" fontSize="12">!Q</text>
          </svg>
        );

      case 'd-latch':
        return (
          <svg viewBox="0 0 300 220" className="w-full h-full">
            <text x="150" y="20" fill={highlightColor} textAnchor="middle" fontSize="14" fontWeight="bold">D Latch (Gated)</text>
            
            {/* Input Labels */}
            <text x="10" y="55" fill="white" fontSize="12">Data</text>
            <text x="10" y="105" fill="white" fontSize="12">Enable</text>

            {/* Input Gating (NANDs or ANDs depending on implementation, visualizing standard architecture) */}
            {/* Simplified Visual: Control Logic -> SR Latch */}
            
            <rect x="50" y="40" width="60" height="80" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
            <text x="80" y="85" fill="white" textAnchor="middle" fontSize="10">Control</text>

            <rect x="150" y="60" width="80" height="60" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
            <text x="190" y="95" fill="white" textAnchor="middle" fontSize="10">SR Latch</text>

            {/* Wires */}
            <line x1="30" y1="50" x2="50" y2="50" stroke={strokeColor} strokeWidth="2" /> {/* D */}
            <line x1="30" y1="100" x2="50" y2="100" stroke={strokeColor} strokeWidth="2" /> {/* E */}

            <line x1="110" y1="70" x2="150" y2="70" stroke={highlightColor} strokeWidth="2" /> {/* S */}
            <line x1="110" y1="110" x2="150" y2="110" stroke={highlightColor} strokeWidth="2" /> {/* R */}

            <line x1="230" y1="90" x2="260" y2="90" stroke={strokeColor} strokeWidth="2" /> {/* Q */}
            <text x="270" y="95" fill="white" fontSize="12">Q</text>

            <text x="150" y="150" fill="gray" textAnchor="middle" fontSize="10">When Enable=1, SR inputs update.</text>
            <text x="150" y="165" fill="gray" textAnchor="middle" fontSize="10">When Enable=0, SR inputs locked.</text>
          </svg>
        );

      case 'mux-2to1':
        return (
           <svg viewBox="0 0 200 150" className="w-full h-full">
            <text x="100" y="20" fill={highlightColor} textAnchor="middle" fontSize="14" fontWeight="bold">Multiplexer (Switch)</text>
            
            {/* Trapezoid Shape */}
            <path d="M60,40 L140,55 L140,95 L60,110 Z" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
            
            {/* Inputs */}
            <line x1="20" y1="50" x2="60" y2="50" stroke={strokeColor} strokeWidth="2" />
            <text x="10" y="55" fill="white" fontSize="12">In 0</text>
            
            <line x1="20" y1="100" x2="60" y2="100" stroke={strokeColor} strokeWidth="2" />
            <text x="10" y="105" fill="white" fontSize="12">In 1</text>
            
            {/* Selector */}
            <line x1="100" y1="130" x2="100" y2="102" stroke={highlightColor} strokeWidth="2" />
            <text x="100" y="145" fill={highlightColor} textAnchor="middle" fontSize="12">Sel</text>

            {/* Output */}
            <line x1="140" y1="75" x2="180" y2="75" stroke={strokeColor} strokeWidth="2" />
            <text x="190" y="80" fill="white" fontSize="12">Out</text>
           </svg>
        );

      case 'alu-block':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <text x="100" y="20" fill={highlightColor} textAnchor="middle" fontSize="14" fontWeight="bold">ALU Architecture</text>

            {/* V Shape */}
            <path d="M50,50 L80,150 L120,150 L150,50 L100,80 Z" fill="#1e293b" stroke={strokeColor} strokeWidth="2" />
            <text x="100" y="110" fill="white" textAnchor="middle" fontSize="12" fontWeight="bold">ALU</text>

            {/* Inputs */}
            <line x1="60" y1="20" x2="60" y2="50" stroke={strokeColor} strokeWidth="4" />
            <text x="60" y="15" fill="white" textAnchor="middle" fontSize="12">A</text>

            <line x1="140" y1="20" x2="140" y2="50" stroke={strokeColor} strokeWidth="4" />
            <text x="140" y="15" fill="white" textAnchor="middle" fontSize="12">B</text>
            
            {/* Opcode */}
            <line x1="20" y1="100" x2="65" y2="100" stroke={highlightColor} strokeWidth="2" />
            <text x="15" y="105" fill={highlightColor} textAnchor="end" fontSize="12">Op</text>

            {/* Output */}
            <line x1="100" y1="150" x2="100" y2="190" stroke={strokeColor} strokeWidth="4" />
            <text x="100" y="195" fill="white" textAnchor="middle" fontSize="12">Result</text>
          </svg>
        );

      default:
        return <div className="text-white text-center p-4">Diagram not found</div>;
    }
  };

  return (
    <div className="w-full aspect-video bg-slate-900 border border-slate-700 rounded-lg p-4 flex items-center justify-center">
      {renderDiagram()}
    </div>
  );
};

export default ManualDiagram;
