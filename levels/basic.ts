import { Level, GateType } from '../types';

export const BASIC_LEVELS: Level[] = [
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
      // Format: [In0, In1, Sel]
      { inputs: [false, false, false], outputs: [false] }, // Sel=0, take In0 (false)
      { inputs: [false, true, false], outputs: [false] },  // Sel=0, take In0 (false)
      { inputs: [true, false, false], outputs: [true] },   // Sel=0, take In0 (true)
      { inputs: [true, true, false], outputs: [true] },    // Sel=0, take In0 (true)
      
      { inputs: [false, false, true], outputs: [false] },  // Sel=1, take In1 (false)
      { inputs: [false, true, true], outputs: [true] },    // Sel=1, take In1 (true)
      { inputs: [true, false, true], outputs: [false] },   // Sel=1, take In1 (false)
      { inputs: [true, true, true], outputs: [true] },     // Sel=1, take In1 (true)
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
      // Inputs: A, B, Cin -> Outputs: Sum, Cout
      { inputs: [false, false, false], outputs: [false, false] }, // 0+0+0 = 00
      { inputs: [false, false, true], outputs: [true, false] },   // 0+0+1 = 01
      { inputs: [false, true, false], outputs: [true, false] },   // 0+1+0 = 01
      { inputs: [false, true, true], outputs: [false, true] },    // 0+1+1 = 10 (2)
      { inputs: [true, false, false], outputs: [true, false] },   // 1+0+0 = 01
      { inputs: [true, false, true], outputs: [false, true] },    // 1+0+1 = 10 (2)
      { inputs: [true, true, false], outputs: [false, true] },    // 1+1+0 = 10 (2)
      { inputs: [true, true, true], outputs: [true, true] },      // 1+1+1 = 11 (3)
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
      // In [A1, A0] -> Out [3, 2, 1, 0] (Big Endian logic for visual clarity: In0 is LSB, In1 is MSB)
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
      { inputs: [false, false, false, false], outputs: [true] }, // 0==0
      { inputs: [false, false, true, false], outputs: [false] }, // 0!=1
      { inputs: [false, false, false, true], outputs: [false] }, // 0!=2
      { inputs: [false, false, true, true], outputs: [false] },  // 0!=3
      { inputs: [false, true, false, false], outputs: [false] }, // 1!=0
      { inputs: [false, true, false, true], outputs: [true] },   // 1==1 
      { inputs: [true, false, true, false], outputs: [true] },   // 2==2
      { inputs: [false, true, false, true], outputs: [true] },   // 1==1 dup check
      { inputs: [true, true, true, true], outputs: [true] },     // 3==3
      { inputs: [true, false, false, true], outputs: [false] },  // 2!=3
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
      // Format: [Data, Sel0, Sel1]
      // If Data is 0, All outputs 0 regardless of selector
      { inputs: [false, false, false, false], outputs: [false, false, false, false] },
      { inputs: [false, true, true], outputs: [false, false, false, false] },
      
      // If Data is 1:
      { inputs: [true, false, false], outputs: [false, false, false, true] }, // Sel 00 -> Out 0
      { inputs: [true, true, false], outputs: [false, false, true, false] },  // Sel 01 -> Out 1 (Sel0 is LSB)
      { inputs: [true, false, true], outputs: [false, true, false, false] },  // Sel 10 -> Out 2
      { inputs: [true, true, true], outputs: [true, false, false, false] },   // Sel 11 -> Out 3
    ]
  },
  {
    id: 11,
    name: "Majority Gate",
    name_zh: "多數決閘",
    description: "In redundancy systems (like on spacecraft), we use voting logic. You have 3 inputs. The Output should be ON if 2 or more inputs are ON. It ignores a single error/failure.",
    description_zh: "在冗餘系統（如太空船）中，我們使用表決邏輯。你有 3 個輸入。如果 2 個或更多輸入開啟，輸出應為開啟。它會忽略單一錯誤/故障。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR],
    goal: "Output True if count(Inputs) >= 2.",
    goal_zh: "如果輸入開啟數量 >= 2，則輸出 True。",
    inputs: 3,
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false], outputs: [false] },
      { inputs: [false, false, true], outputs: [false] },
      { inputs: [false, true, false], outputs: [false] },
      { inputs: [true, false, false], outputs: [false] },
      { inputs: [false, true, true], outputs: [true] },
      { inputs: [true, false, true], outputs: [true] },
      { inputs: [true, true, false], outputs: [true] },
      { inputs: [true, true, true], outputs: [true] },
    ]
  },
  {
    id: 12,
    name: "2-Bit Adder",
    name_zh: "2位元加法器",
    description: "The ultimate challenge for now. Build a circuit that adds two 2-bit numbers. Inputs 0,1 are Number A. Inputs 2,3 are Number B. Produce a 3-bit result (Sum 0, Sum 1, and Carry Out). You will likely need to chain Full Adders logic.",
    description_zh: "目前的終極挑戰。建立一個將兩個 2 位元數字相加的電路。輸入 0,1 是數字 A。輸入 2,3 是數字 B。產生一個 3 位元的結果（總和 0、總和 1 和進位輸出）。你可能需要串聯全加器邏輯。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.XOR],
    goal: "Add two 2-bit numbers.",
    goal_zh: "相加兩個 2 位元數字。",
    inputs: 4, // A0, A1, B0, B1
    outputs: 3, // S0, S1, Cout
    truthTable: [
      // 0+0=0
      { inputs: [false, false, false, false], outputs: [false, false, false] },
      // 1+0=1 (A0=1)
      { inputs: [true, false, false, false], outputs: [true, false, false] },
      // 2+1=3 (A1=1, B0=1) -> 10 + 01 = 11 (S0=1, S1=1, C=0)
      { inputs: [false, true, true, false], outputs: [true, true, false] },
      // 2+2=4 (A1=1, B1=1) -> 10 + 10 = 100 (S0=0, S1=0, C=1)
      { inputs: [false, true, false, true], outputs: [false, false, true] },
      // 3+1=4 (A=11, B=01) -> 100
      { inputs: [true, true, true, false], outputs: [false, false, true] },
      // 3+3=6 (A=11, B=11) -> 110 (S0=0, S1=1, C=1)
      { inputs: [true, true, true, true], outputs: [false, true, true] },
    ]
  },
  // --- Logic-Only Levels ---
  {
    id: 13,
    name: "Odd Parity Generator",
    name_zh: "奇偶校驗器 (Parity)",
    description: "Data transmission often uses a 'Parity Bit' to check for errors. Create a circuit that outputs True if the number of inputs turned ON is ODD (1 or 3 inputs on). Hint: XOR chains are your friend.",
    description_zh: "數據傳輸常使用「同位檢查位元」來檢查錯誤。建立一個電路，如果開啟的輸入數量為「奇數」（1 或 3 個），則輸出 True。提示：XOR 鏈是你的好朋友。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.XOR],
    goal: "Output True if inputs have odd number of 1s.",
    goal_zh: "如果輸入有奇數個 1，則輸出 True。",
    inputs: 3,
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false], outputs: [false] }, // 0
      { inputs: [false, false, true], outputs: [true] },   // 1
      { inputs: [false, true, false], outputs: [true] },   // 1
      { inputs: [false, true, true], outputs: [false] },   // 2
      { inputs: [true, false, false], outputs: [true] },   // 1
      { inputs: [true, false, true], outputs: [false] },   // 2
      { inputs: [true, true, false], outputs: [false] },   // 2
      { inputs: [true, true, true], outputs: [true] },     // 3
    ]
  },
  {
    id: 14,
    name: "Magnitude Comparator (A > B)",
    name_zh: "數值比較器 (A > B)",
    description: "Compare two 2-bit numbers. Inputs 0,1 are A (A0, A1). Inputs 2,3 are B (B0, B1). The Output should be ON only if Number A is STRICTLY GREATER THAN Number B.",
    description_zh: "比較兩個 2 位元數字。輸入 0,1 是 A (A0, A1)。輸入 2,3 是 B (B0, B1)。只有當數字 A 「嚴格大於」數字 B 時，輸出才開啟。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.NOT, GateType.XOR],
    goal: "Output True if A > B.",
    goal_zh: "如果 A > B，輸出 True。",
    inputs: 4, // A0, A1, B0, B1
    outputs: 1,
    truthTable: [
      // A=0 (00), B=0 (00) -> False
      { inputs: [false, false, false, false], outputs: [false] },
      // A=1 (01), B=0 (00) -> True
      { inputs: [true, false, false, false], outputs: [true] },
      // A=2 (10), B=1 (01) -> True
      { inputs: [false, true, true, false], outputs: [true] },
      // A=3 (11), B=3 (11) -> False
      { inputs: [true, true, true, true], outputs: [false] },
      // A=1 (01), B=2 (10) -> False
      { inputs: [true, false, false, true], outputs: [false] },
      // A=3 (11), B=2 (10) -> True
      { inputs: [true, true, false, true], outputs: [true] },
    ]
  },
  {
    id: 15,
    name: "Priority Encoder",
    name_zh: "優先編碼器",
    description: "You have 4 inputs (0, 1, 2, 3). Output the binary index of the HIGHEST active input. Input 3 has highest priority. Example: If Input 3 is ON, Output is 3 (11), ignoring Input 1 or 2.",
    description_zh: "你有 4 個輸入 (0, 1, 2, 3)。輸出最高優先級活動輸入的二進位索引。輸入 3 優先級最高。例如：如果輸入 3 為 ON，輸出為 3 (11)，忽略輸入 1 或 2。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.NOT],
    goal: "Output binary index of highest active input.",
    goal_zh: "輸出最高優先級輸入的二進位索引。",
    inputs: 4, // 0, 1, 2, 3
    outputs: 2, // Bit 0, Bit 1 (Bit 1 is MSB)
    truthTable: [
      // Format: In0, In1, In2, In3
      // No input -> 00 (Default)
      { inputs: [false, false, false, false], outputs: [false, false] },
      // I0 only -> 00
      { inputs: [true, false, false, false], outputs: [false, false] },
      // I1 on (I2, I3 off) -> 01
      { inputs: [true, true, false, false], outputs: [true, false] }, // I0 state doesn't matter
      { inputs: [false, true, false, false], outputs: [true, false] },
      // I2 on (I3 off) -> 10
      { inputs: [true, true, true, false], outputs: [false, true] }, // I0, I1 don't matter
      { inputs: [false, false, true, false], outputs: [false, true] },
      // I3 on -> 11
      { inputs: [true, true, true, true], outputs: [true, true] }, // Others don't matter
      { inputs: [false, false, false, true], outputs: [true, true] },
    ]
  },
];
