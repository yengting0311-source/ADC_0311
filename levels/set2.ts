import { Level, GateType } from '../types';

export const LEVEL_SET_2: Level[] = [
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
      { inputs: [false, false, false, false], outputs: [false, false, false] },
      { inputs: [true, false, false, false], outputs: [true, false, false] },
      { inputs: [false, true, true, false], outputs: [true, true, false] },
      { inputs: [false, true, false, true], outputs: [false, false, true] },
      { inputs: [true, true, true, false], outputs: [false, false, true] },
      { inputs: [true, true, true, true], outputs: [false, true, true] },
    ]
  },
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
      { inputs: [false, false, false, false], outputs: [false] },
      { inputs: [true, false, false, false], outputs: [true] },
      { inputs: [false, true, true, false], outputs: [true] },
      { inputs: [true, true, true, true], outputs: [false] },
      { inputs: [true, false, false, true], outputs: [false] },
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
      { inputs: [false, false, false, false], outputs: [false, false] },
      { inputs: [true, false, false, false], outputs: [false, false] },
      { inputs: [true, true, false, false], outputs: [true, false] }, // I0 state doesn't matter
      { inputs: [false, true, false, false], outputs: [true, false] },
      { inputs: [true, true, true, false], outputs: [false, true] }, // I0, I1 don't matter
      { inputs: [false, false, true, false], outputs: [false, true] },
      { inputs: [true, true, true, true], outputs: [true, true] }, // Others don't matter
      { inputs: [false, false, false, true], outputs: [true, true] },
    ]
  },
  // --- New Levels: Universal Logic (NAND) ---
  {
    id: 16,
    name: "Universal Logic: NAND as NOT",
    name_zh: "萬用邏輯: NAND 轉 NOT",
    description: "The NAND gate is 'Universal', meaning you can build ANY other gate using only NANDs. Let's start simple. Configure a NAND gate to act like a NOT gate. Hint: Tie the inputs together.",
    description_zh: "NAND 閘是「萬用」的，意味著你可以只用 NAND 閘構建任何其他邏輯閘。我們從簡單的開始。配置一個 NAND 閘使其行為像 NOT 閘。提示：將輸入綁在一起。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND],
    goal: "Create a NOT gate using a NAND gate.",
    goal_zh: "使用 NAND 閘建立一個 NOT 閘。",
    inputs: 1,
    outputs: 1,
    truthTable: [
      { inputs: [false], outputs: [true] },
      { inputs: [true], outputs: [false] },
    ]
  },
  {
    id: 17,
    name: "Universal Logic: NAND as AND",
    name_zh: "萬用邏輯: NAND 轉 AND",
    description: "NAND stands for 'NOT AND'. To get a regular AND, you simply need to invert the output of a NAND gate. You already know how to make an inverter from a NAND gate...",
    description_zh: "NAND 代表 'NOT AND'。要得到一般的 AND，你只需反轉 NAND 閘的輸出。你已經知道如何用 NAND 閘製作反相器了...",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND],
    goal: "Create an AND gate using only NAND gates.",
    goal_zh: "只使用 NAND 閘建立一個 AND 閘。",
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
    id: 18,
    name: "Universal Logic: NAND as OR",
    name_zh: "萬用邏輯: NAND 轉 OR",
    description: "This relies on De Morgan's Laws: A OR B is equivalent to NOT(NOT A AND NOT B). Invert the inputs first, then feed them into a NAND gate.",
    description_zh: "這依賴於笛摩根定律：A OR B 等價於 NOT(NOT A AND NOT B)。先反轉輸入，然後將它們送入 NAND 閘。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND],
    goal: "Create an OR gate using only NAND gates.",
    goal_zh: "只使用 NAND 閘建立一個 OR 閘。",
    inputs: 2,
    outputs: 1,
    truthTable: [
      { inputs: [false, false], outputs: [false] },
      { inputs: [false, true], outputs: [true] },
      { inputs: [true, false], outputs: [true] },
      { inputs: [true, true], outputs: [true] },
    ]
  },
  {
    id: 19,
    name: "3-Input AND",
    name_zh: "3輸入 AND",
    description: "Logic gates can be chained to handle more inputs. Create a circuit that is ON only if Inputs A, B, AND C are all ON. You can use standard AND gates here.",
    description_zh: "邏輯閘可以串聯以處理更多輸入。建立一個只有當輸入 A、B 和 C 都為 ON 時才開啟的電路。你在這裡可以使用標準 AND 閘。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND],
    goal: "Output True only if all 3 inputs are True.",
    goal_zh: "只有當所有 3 個輸入都為 True 時輸出 True。",
    inputs: 3,
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false], outputs: [false] },
      { inputs: [true, false, false], outputs: [false] },
      { inputs: [false, true, false], outputs: [false] },
      { inputs: [true, true, false], outputs: [false] },
      { inputs: [true, true, true], outputs: [true] },
    ]
  },
  {
    id: 20,
    name: "XOR from NANDs",
    name_zh: "純 NAND 打造 XOR",
    description: "The classic logic puzzle. Build an XOR gate using exactly 4 NAND gates. A XOR B = (A NAND (A NAND B)) NAND (B NAND (A NAND B)). This is how XOR is often built on real chips.",
    description_zh: "經典的邏輯謎題。準確使用 4 個 NAND 閘建立一個 XOR 閘。A XOR B = (A NAND (A NAND B)) NAND (B NAND (A NAND B))。這就是真實晶片上構建 XOR 的方式。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND],
    goal: "Create XOR using only NAND gates.",
    goal_zh: "只使用 NAND 閘建立 XOR。",
    inputs: 2,
    outputs: 1,
    truthTable: [
      { inputs: [false, false], outputs: [false] },
      { inputs: [false, true], outputs: [true] },
      { inputs: [true, false], outputs: [true] },
      { inputs: [true, true], outputs: [false] },
    ]
  },
];