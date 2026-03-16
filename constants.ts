import { GateType } from './types';

export const GATE_CONFIG: Record<GateType, { inputs: number; outputs: number; color: string; symbol: string }> = {
  [GateType.AND]: { inputs: 2, outputs: 1, color: 'border-red-500', symbol: '&' },
  [GateType.OR]: { inputs: 2, outputs: 1, color: 'border-blue-500', symbol: '≥1' },
  [GateType.NOT]: { inputs: 1, outputs: 1, color: 'border-yellow-500', symbol: '1' },
  [GateType.XOR]: { inputs: 2, outputs: 1, color: 'border-purple-500', symbol: '=1' },
  [GateType.NAND]: { inputs: 2, outputs: 1, color: 'border-orange-500', symbol: '!&' },
  [GateType.HALF_ADDER]: { inputs: 2, outputs: 2, color: 'border-cyan-500', symbol: 'HA' },
  [GateType.FULL_ADDER]: { inputs: 3, outputs: 2, color: 'border-indigo-500', symbol: 'FA' },
  [GateType.INPUT]: { inputs: 0, outputs: 1, color: 'border-green-500', symbol: 'SW' },
  [GateType.OUTPUT]: { inputs: 1, outputs: 0, color: 'border-gray-200', symbol: 'LED' },
};
