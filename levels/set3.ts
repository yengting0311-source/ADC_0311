import { Level, GateType } from '../types';

export const LEVEL_SET_3: Level[] = [
  {
    id: 21,
    name: "4-Bit Adder",
    name_zh: "4位元加法器",
    description: "Now we scale up. You have unlocked the 'Full Adder' module! Use it to add two 4-bit numbers (A0-A3 and B0-B3). Connect the Carry Out of one stage to the Carry In of the next.",
    description_zh: "現在我們擴大規模。你已解鎖「全加器」模組！用它來相加兩個 4 位元數字（A0-A3 和 B0-B3）。將一個階段的進位輸出連接到下一個階段的進位輸入。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.FULL_ADDER],
    goal: "Input A (4-bit) + Input B (4-bit) = Output (5-bit)",
    goal_zh: "輸入 A (4位元) + 輸入 B (4位元) = 輸出 (5位元)",
    inputs: 8, // A0..A3, B0..B3
    outputs: 5, // S0..S3, Cout
    truthTable: [
      { inputs: [false, false, false, false, false, false, false, false], outputs: [false, false, false, false, false] },
      { inputs: [true, false, false, false, true, false, false, false], outputs: [false, true, false, false, false] },
      { inputs: [true, true, false, false, true, false, false, false], outputs: [false, false, true, false, false] },
      { inputs: [true, true, true, true, true, false, false, false], outputs: [false, false, false, false, true] },
      { inputs: [true, false, true, false, true, false, true, false], outputs: [false, true, false, true, false] },
    ]
  },
  {
    id: 22,
    name: "Negative Numbers",
    name_zh: "負數運算 (補數)",
    description: "Computers store negative numbers using 'Two's Complement'. To make a number negative (-A), you invert all bits of A and add 1. Create a circuit that outputs -A (4-bit).",
    description_zh: "電腦使用「二補數」儲存負數。要產生負數 (-A)，需將 A 的所有位元反轉並加 1。建立一個輸出 -A (4位元) 的電路。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NOT, GateType.FULL_ADDER, GateType.HALF_ADDER],
    goal: "Convert Input A to -A (Two's Complement).",
    goal_zh: "將輸入 A 轉換為 -A (二補數)。",
    inputs: 4, // A0..A3
    outputs: 4, // Result bits
    truthTable: [
      { inputs: [false, false, false, false], outputs: [false, false, false, false] },
      { inputs: [true, false, false, false], outputs: [true, true, true, true] },
      { inputs: [false, true, false, false], outputs: [false, true, true, true] },
    ]
  },
  {
    id: 23,
    name: "4-Bit Subtractor",
    name_zh: "4位元減法器",
    description: "Subtraction is just adding a negative number! A - B is the same as A + (-B). Use your knowledge of Two's Complement (Invert B + 1) and Full Adders to calculate A - B.",
    description_zh: "減法其實就是加上負數！A - B 等於 A + (-B)。利用二補數知識（反轉 B 並加 1）和全加器來計算 A - B。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NOT, GateType.FULL_ADDER, GateType.XOR],
    goal: "Calculate A (4-bit) - B (4-bit).",
    goal_zh: "計算 A (4位元) - B (4位元)。",
    inputs: 8, // A0..A3, B0..B3
    outputs: 5, // Result + Cout (borrow)
    truthTable: [
       { inputs: [true, true, false, false, true, false, false, false], outputs: [false, true, false, false, true] },
       { inputs: [true, false, true, false, true, false, true, false], outputs: [false, false, false, false, true] },
       { inputs: [false, true, false, false, true, true, false, false], outputs: [true, true, true, true, false] },
    ]
  },
  {
    id: 24,
    name: "Zero Flag",
    name_zh: "零標誌檢測",
    description: "The CPU needs to know if a calculation resulted in Zero. Create a circuit that outputs ON if and only if all 4 input bits are OFF. This is called the 'Zero Flag'.",
    description_zh: "CPU 需要知道計算結果是否為零。建立一個電路，當且僅當所有 4 個輸入位元都為 OFF 時，輸出開啟。這稱為「零標誌」。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.OR, GateType.NOT, GateType.NAND],
    goal: "Output True only if input is 0000.",
    goal_zh: "只有當輸入為 0000 時輸出 True。",
    inputs: 4,
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false, false], outputs: [true] },
      { inputs: [true, false, false, false], outputs: [false] },
      { inputs: [false, true, false, false], outputs: [false] },
      { inputs: [false, false, true, false], outputs: [false] },
      { inputs: [false, false, false, true], outputs: [false] },
      { inputs: [true, true, true, true], outputs: [false] },
    ]
  },
  {
    id: 25,
    name: "Simple ALU",
    name_zh: "簡易 ALU (算術邏輯單元)",
    description: "Combine everything! Inputs: A (4-bit), B (4-bit), and OP (Operation Code). If OP is OFF, calculate A + B. If OP is ON, calculate A - B. Use a Multiplexer logic or XOR conditional inversion.",
    description_zh: "整合一切！輸入：A (4位元)、B (4位元) 和 OP (操作碼)。如果 OP 為 OFF，計算 A + B。如果 OP 為 ON，計算 A - B。使用多工器邏輯或 XOR 條件反轉。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.FULL_ADDER, GateType.XOR, GateType.NOT],
    goal: "OP=0: Add, OP=1: Subtract.",
    goal_zh: "OP=0: 加法, OP=1: 減法。",
    inputs: 9, 
    outputs: 5,
    truthTable: [
      { inputs: [true, false, false, false, true, false, false, false, false], outputs: [false, true, false, false, false] },
      { inputs: [true, true, false, false, true, false, false, false, true], outputs: [false, true, false, false, true] },
    ]
  },
  {
    id: 26,
    name: "SR Latch (Memory)",
    name_zh: "SR 鎖存器 (記憶體)",
    description: "Welcome to Sequential Logic! We need to store a bit. Use two NAND gates feeding back into each other to create an SR Latch. S (Set) sets Output to 1. R (Reset) sets Output to 0. (Active Low inputs).",
    description_zh: "歡迎來到時序邏輯！我們需要儲存一個位元。使用兩個互相回授的 NAND 閘來建立 SR 鎖存器。S (Set) 將輸出設為 1。R (Reset) 將輸出設為 0。(低電位觸發)。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND],
    goal: "Create a circuit that remembers its state.",
    goal_zh: "建立一個能記住狀態的電路。",
    inputs: 2, 
    outputs: 1, 
    truthTable: [
      { inputs: [true, true], outputs: [false] },
      { inputs: [false, true], outputs: [true] },
      { inputs: [true, true], outputs: [true] },
      { inputs: [true, false], outputs: [false] },
      { inputs: [true, true], outputs: [false] },
    ],
    manual: [
      {
        title: "The Feedback Loop",
        title_zh: "回授迴路",
        text: "Normally, inputs flow directly to outputs. But what if we connect an output back into an input? This creates 'Feedback'. By connecting two NAND gates in a cross-pattern, the circuit can 'lock' itself into a state (0 or 1).",
        text_zh: "通常，輸入直接流向輸出。但如果我們將輸出連接回輸入會發生什麼？這創造了「回授 (Feedback)」。透過交叉連接兩個 NAND 閘，電路可以將自己「鎖定」在一種狀態（0 或 1）。",
        diagramId: "sr-latch"
      },
      {
        title: "Set and Reset",
        title_zh: "設定與重置",
        text: "In a standard NAND latch, inputs are 'Active Low'. This means pulling 'S' to 0 sets the memory to 1. Pulling 'R' to 0 resets it to 0. When both are 1, it remembers the last state.",
        text_zh: "在標準 NAND 鎖存器中，輸入是「低電位觸發 (Active Low)」。這意味著將 'S' 拉至 0 會將記憶體設為 1。將 'R' 拉至 0 會將其重置為 0。當兩者都為 1 時，它會記住最後的狀態。"
      }
    ]
  },
  {
    id: 27,
    name: "D Latch (Gated)",
    name_zh: "D 鎖存器 (閘控)",
    description: "The SR Latch is unstable. A D-Latch is safer. Input 'Data' contains the value. Input 'Enable' decides WHEN to save. If Enable is ON, Output = Data. If Enable is OFF, Output stays the same (Memory).",
    description_zh: "SR 鎖存器不穩定。D 鎖存器更安全。輸入 'Data' 包含數值。輸入 'Enable' 決定何時儲存。如果 Enable 為 ON，輸出 = Data。如果 Enable 為 OFF，輸出保持不變（記憶）。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND, GateType.NOT, GateType.AND, GateType.OR],
    goal: "Save Data only when Enable is high.",
    goal_zh: "只有當 Enable 為高電位時儲存 Data。",
    inputs: 2, // Data (In0), Enable (In1)
    outputs: 1,
    truthTable: [
      { inputs: [true, true], outputs: [true] },
      { inputs: [false, false], outputs: [true] },
      { inputs: [false, true], outputs: [false] },
      { inputs: [true, false], outputs: [false] },
    ],
    manual: [
      {
        title: "The Gatekeeper",
        title_zh: "守門員",
        text: "The SR Latch is hard to control. We want to separate 'What to save' (Data) from 'When to save' (Enable). By adding control gates in front of the SR Latch, we create the D Latch (Data Latch).",
        text_zh: "SR 鎖存器很難控制。我們希望將「儲存什麼」(Data) 與「何時儲存」(Enable) 分開。通過在 SR 鎖存器前增加控制閘，我們創造了 D 鎖存器。",
        diagramId: "d-latch"
      },
      {
        title: "Mechanism",
        title_zh: "機制",
        text: "When Enable is 0, the inputs to the internal SR latch are locked at 1 (Hold state). When Enable is 1, the Data signal is allowed to pass through, setting or resetting the latch.",
        text_zh: "當 Enable 為 0 時，內部 SR 鎖存器的輸入被鎖定為 1（保持狀態）。當 Enable 為 1 時，Data 訊號被允許通過，設定或重置鎖存器。"
      }
    ]
  },
  {
    id: 28,
    name: "2-Bit Register",
    name_zh: "2位元暫存器",
    description: "Let's store more data. Build two D-Latches in parallel. This is a 2-Bit Register. It has 2 Data inputs and 1 shared Enable line. When Enable is ON, both bits are updated.",
    description_zh: "我們來儲存更多數據。並聯建立兩個 D 鎖存器。這是一個 2 位元暫存器。它有 2 個數據輸入和 1 個共用的 Enable 線。當 Enable 為 ON 時，兩個位元都會更新。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND, GateType.NOT, GateType.AND],
    goal: "Store 2 bits simultaneously.",
    goal_zh: "同時儲存 2 個位元。",
    inputs: 3, // D0, D1, Enable
    outputs: 2, // Q0, Q1
    truthTable: [
      { inputs: [true, true, true], outputs: [true, true] },
      { inputs: [false, false, false], outputs: [true, true] },
      { inputs: [true, false, true], outputs: [true, false] },
      { inputs: [false, true, false], outputs: [true, false] },
    ],
    manual: [
      {
        title: "Scaling Up",
        title_zh: "擴展規模",
        text: "A 'Register' is simply a collection of Latches that share a common Clock or Enable line. To store a 2-bit number, we just lay down two D-Latches side by side.",
        text_zh: "「暫存器」只是一組共享時脈或 Enable 線的鎖存器集合。要儲存 2 位元數字，我們只需將兩個 D 鎖存器並排放置。",
      },
      {
        title: "Shared Control",
        title_zh: "共享控制",
        text: "Connect the 'Enable' input to the Enable pin of BOTH latches. When you flip the Enable switch, both bits of memory are written at the exact same instant.",
        text_zh: "將 'Enable' 輸入連接到兩個鎖存器的 Enable 腳位。當你切換 Enable 開關時，記憶體的兩個位元會在同一瞬間被寫入。"
      }
    ]
  },
  {
    id: 29,
    name: "4-Bit Multiplexer",
    name_zh: "4位元多工器 (匯流排選擇)",
    description: "In a CPU, we often need to select which number goes onto the main Bus. Select between Input A (4-bit) and Input B (4-bit) using a Selector bit. If Sel=0, Out=A. If Sel=1, Out=B.",
    description_zh: "在 CPU 中，我們經常需要選擇哪個數字進入主匯流排。使用選擇位元在輸入 A (4位元) 和輸入 B (4位元) 之間選擇。如果 Sel=0，輸出=A。如果 Sel=1，輸出=B。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.AND, GateType.OR, GateType.NOT],
    goal: "Select 4-bit Bus A or B.",
    goal_zh: "選擇 4 位元匯流排 A 或 B。",
    inputs: 9, // A0-3, B0-3, Sel
    outputs: 4,
    truthTable: [
      { inputs: [false, true, false, true, true, true, true, true, false], outputs: [false, true, false, true] },
      { inputs: [false, true, false, true, true, true, false, false, true], outputs: [true, true, false, false] },
    ],
    manual: [
      {
        title: "Traffic Control",
        title_zh: "交通管制",
        text: "A Multiplexer (Mux) routes data. Think of it as a programmable switch. The 'Selector' wire determines which input path is connected to the output path.",
        text_zh: "多工器 (Mux) 負責路由數據。把它想像成一個可編程的開關。「選擇器」線決定哪條輸入路徑連接到輸出路徑。",
        diagramId: "mux-2to1"
      },
      {
        title: "Logic Implementation",
        title_zh: "邏輯實作",
        text: "For a single bit: Output = (A AND NOT Sel) OR (B AND Sel). You need to replicate this structure 4 times for a 4-bit bus.",
        text_zh: "對於單一位元：Output = (A AND NOT Sel) OR (B AND Sel)。你需要為 4 位元匯流排複製此結構 4 次。"
      }
    ]
  },
  {
    id: 30,
    name: "4-Bit Equality Check",
    name_zh: "4位元相等檢測",
    description: "Check if two 4-bit numbers (A and B) are exactly equal. Output 1 if A == B, otherwise 0. You've done this for 2 bits before, now scale it up!",
    description_zh: "檢查兩個 4 位元數字 (A 和 B) 是否完全相等。如果 A == B 輸出 1，否則輸出 0。你之前做過 2 位元的，現在擴大規模！",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.XOR, GateType.NOT, GateType.AND],
    goal: "A == B ?",
    goal_zh: "A == B ?",
    inputs: 8, // A0-3, B0-3
    outputs: 1,
    truthTable: [
      { inputs: [false, false, false, false, false, false, false, false], outputs: [true] },
      { inputs: [true, false, true, false, true, false, true, false], outputs: [true] },
      { inputs: [true, false, true, false, false, false, true, false], outputs: [false] },
    ]
  },
];