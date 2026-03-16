import { Level, GateType } from '../types';

export const SANDBOX_LEVEL: Level = {
    id: 99,
    name: "Sandbox Mode",
    name_zh: "沙盒模式",
    description: "No goals, no limits. You have access to all components including Inputs and Outputs. Build whatever you want to experiment with!",
    description_zh: "沒有目標，沒有限制。你可以使用所有元件，包含輸入和輸出。自由構建你想要實驗的任何東西！",
    availableGates: [
        GateType.INPUT, GateType.OUTPUT, 
        GateType.AND, GateType.OR, GateType.NOT, GateType.XOR, GateType.NAND, 
        GateType.HALF_ADDER, GateType.FULL_ADDER
    ],
    goal: "Build anything.",
    goal_zh: "自由建造。",
    inputs: 0,
    outputs: 0,
    truthTable: []
  };
