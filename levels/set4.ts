import { Level, GateType } from '../types';

export const LEVEL_SET_4: Level[] = [
  {
    id: 31,
    name: "Bit Shifter (Left)",
    name_zh: "位元位移器 (左移)",
    description: "Shifting bits to the left is equivalent to multiplying by 2. Create a circuit that takes 4 bits (A) and shifts them left by 1 position. In0 -> Out1, In1 -> Out2... Input 0 fills the gap.",
    description_zh: "將位元向左移動相當於乘以 2。建立一個電路，將 4 個位元 (A) 向左移動 1 個位置。In0 -> Out1, In1 -> Out2... 輸入 0 填補空缺。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND], // Mostly just wiring, but AND to force buffer
    goal: "Shift Left (x2).",
    goal_zh: "左移 (x2)。",
    inputs: 4,
    outputs: 5, // 4 bits + carry/overflow
    truthTable: [
      { inputs: [true, false, false, false], outputs: [false, true, false, false, false] },
      { inputs: [true, true, false, false], outputs: [false, true, true, false, false] },
      { inputs: [false, false, false, true], outputs: [false, false, false, false, true] },
    ]
  },
  {
    id: 32,
    name: "2-Bit Multiplier",
    name_zh: "2位元乘法器",
    description: "Calculate the product of two 2-bit numbers. A (2-bit) * B (2-bit) = P (4-bit). Max value 3*3=9 (1001). Hint: Binary multiplication is just ANDing bits and adding the partial sums.",
    description_zh: "計算兩個 2 位元數字的乘積。A (2位元) * B (2位元) = P (4位元)。最大值 3*3=9 (1001)。提示：二進位乘法只是將位元進行 AND 運算，然後相加部分和。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.HALF_ADDER],
    goal: "Calculate A * B.",
    goal_zh: "計算 A * B。",
    inputs: 4, // A0, A1, B0, B1
    outputs: 4, // P0..P3
    truthTable: [
      { inputs: [false, true, false, false], outputs: [false, false, false, false] },
      { inputs: [false, true, false, true], outputs: [false, false, true, false] },
      { inputs: [true, true, false, true], outputs: [false, true, true, false] },
      { inputs: [true, true, true, true], outputs: [true, false, false, true] },
    ]
  },
  {
    id: 33,
    name: "Opcode Decoder",
    name_zh: "操作碼解碼器",
    description: "The CPU Control Unit reads an 'Opcode' (Operation Code) and turns on a specific control line. Convert a 3-bit Opcode (0-7) into 8 individual Enable lines. Only one output should be ON at a time.",
    description_zh: "CPU 控制單元讀取「操作碼」(Opcode) 並開啟特定的控制線。將 3 位元操作碼 (0-7) 轉換為 8 條獨立的 Enable 線。一次只有一個輸出應為 ON。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.NOT],
    goal: "Decode binary 0-7 to line 0-7.",
    goal_zh: "將二進位 0-7 解碼為線路 0-7。",
    inputs: 3,
    outputs: 8,
    truthTable: [
      { inputs: [false, false, false], outputs: [true, false, false, false, false, false, false, false] },
      { inputs: [true, false, true], outputs: [false, false, false, false, false, true, false, false] },
      { inputs: [true, true, true], outputs: [false, false, false, false, false, false, false, true] },
    ]
  },
  {
    id: 34,
    name: "Counter Logic (Next State)",
    name_zh: "計數器邏輯 (下一狀態)",
    description: "To count (0, 1, 2...), we need logic that calculates 'Current + 1'. Given a 3-bit input, output the next number in the sequence. If Input is 7 (111), Output should be 0 (000).",
    description_zh: "為了計數 (0, 1, 2...)，我們需要計算「當前 + 1」的邏輯。給定 3 位元輸入，輸出序列中的下一個數字。如果輸入是 7 (111)，輸出應為 0 (000)。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.HALF_ADDER, GateType.XOR, GateType.AND],
    goal: "Calculate Input + 1 (Mod 8).",
    goal_zh: "計算輸入 + 1 (Mod 8)。",
    inputs: 3,
    outputs: 3,
    truthTable: [
      { inputs: [false, false, false], outputs: [true, false, false] },
      { inputs: [true, false, false], outputs: [false, true, false] },
      { inputs: [true, true, false], outputs: [false, false, true] },
      { inputs: [true, true, true], outputs: [false, false, false] },
    ]
  },
  {
    id: 35,
    name: "The Grand ALU",
    name_zh: "終極 ALU",
    description: "The Final Challenge. Build a 4-function ALU. Inputs: A(4), B(4), Op(2). Op 00: A+B. Op 01: A-B. Op 10: A AND B. Op 11: A XOR B. Good luck, Architect.",
    description_zh: "最終挑戰。建立一個 4 功能的 ALU。輸入：A(4)、B(4)、Op(2)。Op 00: A+B。Op 01: A-B。Op 10: A AND B。Op 11: A XOR B。祝好運，架構師。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.FULL_ADDER, GateType.AND, GateType.OR, GateType.XOR, GateType.NOT],
    goal: "Implement + , - , & , ^ based on Opcode.",
    goal_zh: "根據操作碼實作 + , - , & , ^。",
    inputs: 10, // A(4), B(4), Op(2)
    outputs: 5, // Result(4) + Overflow/Carry(1)
    truthTable: [
      { inputs: [false, true, false, false, false, true, false, false, false, false], outputs: [false, false, true, false, false] },
      { inputs: [true, true, false, false, true, false, false, false, true, false], outputs: [false, true, false, false, true] },
      { inputs: [false, false, true, true, false, true, false, true, false, true], outputs: [false, false, false, true, false] },
      { inputs: [false, false, true, true, false, true, false, true, true, true], outputs: [false, true, true, false, false] },
    ],
    manual: [
      {
        title: "ALU Architecture",
        title_zh: "ALU 架構",
        text: "The Arithmetic Logic Unit (ALU) is the calculating brain. It performs different operations based on the 'Opcode'. You need to compute all possible results (Sum, Diff, And, Xor) simultaneously and then use Muxes to pick the right answer.",
        text_zh: "算術邏輯單元 (ALU) 是計算的大腦。它根據「操作碼」執行不同的操作。你需要同時計算所有可能的結果（和、差、與、異或），然後使用多工器 (Mux) 選擇正確的答案。",
        diagramId: "alu-block"
      },
      {
        title: "Divide and Conquer",
        title_zh: "分而治之",
        text: "Build 4 separate blocks: Adder, Subtractor, AND-er, XOR-er. Then build a large Multiplexer tree that selects one of these 4 outputs based on the 2 Opcode bits.",
        text_zh: "建立 4 個獨立的區塊：加法器、減法器、AND 運算器、XOR 運算器。然後建立一個大型多工器樹，根據 2 個操作碼位元選擇這 4 個輸出之一。"
      }
    ]
  },
];