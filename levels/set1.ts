import { Level, GateType } from '../types';

export const LEVEL_SET_1: Level[] = [
  {
    id: 1,
    name: "The Beginning",
    name_zh: "起源",
    description: "Welcome to Logic Architect. Your first task is simple: Connect the power source (Switch) directly to the indicator (LED). This verifies the circuit has continuity.",
    description_zh: "歡迎來到邏輯架構師。你的第一個任務很簡單：將電源（開關）直接連接到指示燈（LED）。這將驗證電路是否連通。",
    availableGates: [GateType.INPUT, GateType.OUTPUT],
    goal: "Make the light turn on when the switch is on.",
    goal_zh: "當開關開啟時，讓燈亮起。",
    inputs: 1,
    outputs: 1,
    truthTable: [
      { inputs: [false], outputs: [false] },
      { inputs: [true], outputs: [true] },
    ]
  },
  {
    id: 2,
    name: "Inverter",
    name_zh: "反相器",
    description: "Sometimes we need the opposite signal. Using a NOT gate (Inverter), create a circuit where the light is OFF when the switch is ON, and ON when the switch is OFF.",
    description_zh: "有時我們需要相反的訊號。使用 NOT 閘（反相器），建立一個電路，使開關開啟時燈熄滅，開關關閉時燈亮起。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NOT],
    goal: "Invert the signal.",
    goal_zh: "反轉訊號。",
    inputs: 1,
    outputs: 1,
    truthTable: [
      { inputs: [false], outputs: [true] },
      { inputs: [true], outputs: [false] },
    ]
  },
  {
    id: 3,
    name: "Safety Interlock (AND)",
    name_zh: "安全互鎖 (AND)",
    description: "Imagine a heavy machine that requires two operators to press buttons simultaneously to start. Use an AND gate to ensure the output is ON only when BOTH inputs are ON.",
    description_zh: "想像一台重型機器需要兩名操作員同時按下按鈕才能啟動。使用 AND 閘確保只有當「兩個」輸入都開啟時，輸出才開啟。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND],
    goal: "Implement AND logic.",
    goal_zh: "實作 AND 邏輯。",
    inputs: 2,
    outputs: 1,
    truthTable: [
      { inputs: [false, false], outputs: [false] },
      { inputs: [false, true], outputs: [false] },
      { inputs: [true, false], outputs: [false] },
      { inputs: [true, true], outputs: [true] },
    ]
  },
  {
    id: 4,
    name: "Exclusive Decision (XOR)",
    name_zh: "互斥決策 (XOR)",
    description: "We need a circuit that detects when inputs are different. The light should turn ON if Switch A is ON, OR Switch B is ON, but NOT both. This is called Exclusive OR.",
    description_zh: "我們需要一個電路來檢測輸入是否不同。如果開關 A 開啟，或開關 B 開啟，但不是兩者都開啟時，燈應該亮起。這稱為「互斥或」(XOR)。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.NOT], 
    goal: "Build an XOR gate using basic gates.",
    goal_zh: "使用基本邏輯閘構建 XOR 閘。",
    inputs: 2,
    outputs: 1,
    truthTable: [
      { inputs: [false, false], outputs: [false] },
      { inputs: [false, true], outputs: [true] },
      { inputs: [true, false], outputs: [true] },
      { inputs: [true, true], outputs: [false] },
    ]
  },
  {
    id: 5,
    name: "Half Adder",
    name_zh: "半加器",
    description: "Let's start calculating. When we add two binary bits, 1+1 equals 2 (which is '10' in binary). The 'Sum' is the right digit (0), and the 'Carry' is the left digit (1). Output 0 is Sum, Output 1 is Carry.",
    description_zh: "開始計算吧。當我們相加兩個二進位位元時，1+1 等於 2（二進位是 '10'）。'總和 (Sum)' 是右邊的位數 (0)，'進位 (Carry)' 是左邊的位數 (1)。輸出 0 是總和，輸出 1 是進位。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.XOR],
    goal: "Output 0: Sum (XOR), Output 1: Carry (AND).",
    goal_zh: "輸出 0: 總和 (XOR)，輸出 1: 進位 (AND)。",
    inputs: 2,
    outputs: 2,
    truthTable: [
      { inputs: [false, false], outputs: [false, false] }, // 0 + 0 = 00
      { inputs: [false, true], outputs: [true, false] },  // 0 + 1 = 01
      { inputs: [true, false], outputs: [true, false] },  // 1 + 0 = 01
      { inputs: [true, true], outputs: [false, true] },   // 1 + 1 = 10 (Sum 0, Carry 1)
    ]
  },
  {
    id: 6,
    name: "The Selector (Multiplexer)",
    name_zh: "數據選擇器 (Multiplexer)",
    description: "A Multiplexer (Mux) is like a train track switch. Input 2 is the 'Selector'. If Selector is OFF, the signal from Input 0 passes to the Output. If Selector is ON, the signal from Input 1 passes.",
    description_zh: "多工器 (Mux) 就像鐵軌轉轍器。輸入 2 是「選擇器」。如果選擇器關閉，輸入 0 的訊號會傳送到輸出。如果選擇器開啟，輸入 1 的訊號會傳送。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.NOT],
    goal: "Build a 2-to-1 Multiplexer.",
    goal_zh: "建立一個 2對1 多工器。",
    inputs: 3, // In 0, In 1, Selector
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false], outputs: [false] },
      { inputs: [false, true, false], outputs: [false] },
      { inputs: [true, false, false], outputs: [true] },
      { inputs: [true, true, false], outputs: [true] },
      { inputs: [false, false, true], outputs: [false] },
      { inputs: [false, true, true], outputs: [true] },
      { inputs: [true, false, true], outputs: [false] },
      { inputs: [true, true, true], outputs: [true] },
    ]
  },
  {
    id: 7,
    name: "Full Adder",
    name_zh: "全加器",
    description: "The heart of a CPU. Unlike the Half Adder, a Full Adder can handle a 'Carry In' from a previous addition. Add A, B, and Carry-In together. Output the Sum and Carry-Out. Hint: Chain two Half Adders.",
    description_zh: "CPU 的核心。與半加器不同，全加器可以處理來自前次加法的「進位輸入 (Carry In)」。將 A、B 和進位輸入相加。輸出總和與進位輸出。提示：串聯兩個半加器。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.XOR],
    goal: "Create a circuit that adds 3 input bits.",
    goal_zh: "建立一個能相加 3 個輸入位元的電路。",
    inputs: 3, // A, B, Cin
    outputs: 2, // Sum, Cout
    truthTable: [
      { inputs: [false, false, false], outputs: [false, false] },
      { inputs: [false, false, true], outputs: [true, false] },
      { inputs: [false, true, false], outputs: [true, false] },
      { inputs: [false, true, true], outputs: [false, true] },
      { inputs: [true, false, false], outputs: [true, false] },
      { inputs: [true, false, true], outputs: [false, true] },
      { inputs: [true, true, false], outputs: [false, true] },
      { inputs: [true, true, true], outputs: [true, true] },
    ]
  },
  {
    id: 8,
    name: "2-to-4 Decoder",
    name_zh: "2對4 解碼器",
    description: "Computer memory uses 'Addresses' to find data. A decoder turns a binary address into a single active signal line. Inputs 0 and 1 represent a 2-bit number (0-3). Turn ON the corresponding Output (Out 0, 1, 2, or 3).",
    description_zh: "電腦記憶體使用「位址」來尋找數據。解碼器將二進位位址轉換為單一活動訊號線。輸入 0 和 1 代表一個 2 位元數字 (0-3)。開啟對應的輸出 (Out 0, 1, 2, 或 3)。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.NOT],
    goal: "Activate only the output corresponding to the binary input.",
    goal_zh: "僅啟動對應於二進位輸入的輸出。",
    inputs: 2, // Address bits
    outputs: 4, // 4 possible lines
    truthTable: [
      { inputs: [false, false], outputs: [false, false, false, true] }, // 00 -> Out 0
      { inputs: [false, true], outputs: [false, false, true, false] },  // 01 -> Out 1
      { inputs: [true, false], outputs: [false, true, false, false] },  // 10 -> Out 2
      { inputs: [true, true], outputs: [true, false, false, false] },   // 11 -> Out 3
    ]
  },
  {
    id: 9,
    name: "Equality Comparator",
    name_zh: "相等比較器",
    description: "Computers often need to check if two numbers are identical. Input A is 2-bits (In 0, 1) and Input B is 2-bits (In 2, 3). Turn the Output ON only if Number A equals Number B. Hint: XNOR gate checks equality for 1 bit.",
    description_zh: "電腦經常需要檢查兩個數字是否相同。輸入 A 是 2 位元 (In 0, 1)，輸入 B 是 2 位元 (In 2, 3)。只有當數字 A 等於數字 B 時，才開啟輸出。提示：XNOR 閘可檢查 1 位元的相等性。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.XOR, GateType.NOT],
    goal: "Output TRUE if Input Pair A == Input Pair B.",
    goal_zh: "如果輸入對 A == 輸入對 B，則輸出 TRUE。",
    inputs: 4, // A0, A1, B0, B1
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false, false], outputs: [true] },
      { inputs: [false, false, true, false], outputs: [false] },
      { inputs: [false, false, false, true], outputs: [false] },
      { inputs: [false, false, true, true], outputs: [false] },
      { inputs: [false, true, false, false], outputs: [false] },
      { inputs: [false, true, false, true], outputs: [true] },
      { inputs: [true, false, true, false], outputs: [true] },
      { inputs: [false, true, false, true], outputs: [true] },
      { inputs: [true, true, true, true], outputs: [true] },
      { inputs: [true, false, false, true], outputs: [false] },
    ]
  },
  {
    id: 10,
    name: "1-to-4 Demultiplexer",
    name_zh: "1對4 解多工器",
    description: "The opposite of the Multiplexer. You have 1 Data Input (Input 0) and 2 Selector Inputs (Input 1, 2). Route the Data signal to one of the 4 Outputs based on the Selector value.",
    description_zh: "多工器的相反。你有 1 個數據輸入 (Input 0) 和 2 個選擇器輸入 (Input 1, 2)。根據選擇器的值，將數據訊號路由到 4 個輸出之一。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.NOT],
    goal: "Route Input 0 to the correct Output pin.",
    goal_zh: "將輸入 0 路由到正確的輸出腳位。",
    inputs: 3, // Data, Sel0, Sel1
    outputs: 4,
    truthTable: [
      { inputs: [false, false, false, false], outputs: [false, false, false, false] },
      { inputs: [false, true, true], outputs: [false, false, false, false] },
      { inputs: [true, false, false], outputs: [false, false, false, true] },
      { inputs: [true, true, false], outputs: [false, false, true, false] },
      { inputs: [true, false, true], outputs: [false, true, false, false] },
      { inputs: [true, true, true], outputs: [true, false, false, false] },
    ]
  },
];