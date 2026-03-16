import { Level, GateType } from '../types';

export const ADVANCED_LEVELS: Level[] = [
  // --- Module Levels (Renumbered) ---
  {
    id: 16,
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
      // A=0, B=0
      { inputs: [false, false, false, false, false, false, false, false], outputs: [false, false, false, false, false] },
      // A=1 (0001), B=1 (0001) -> Sum=2 (00010)
      { inputs: [true, false, false, false, true, false, false, false], outputs: [false, true, false, false, false] },
      // A=3 (0011), B=1 (0001) -> Sum=4 (00100)
      { inputs: [true, true, false, false, true, false, false, false], outputs: [false, false, true, false, false] },
      // A=15 (1111), B=1 (0001) -> Sum=16 (10000)
      { inputs: [true, true, true, true, true, false, false, false], outputs: [false, false, false, false, true] },
       // A=5 (0101), B=5 (0101) -> Sum=10 (01010)
       { inputs: [true, false, true, false, true, false, true, false], outputs: [false, true, false, true, false] },
    ]
  },
  {
    id: 17,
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
      // 0 -> 0 (0000 -> 1111 + 1 = 0000)
      { inputs: [false, false, false, false], outputs: [false, false, false, false] },
      // 1 (0001) -> -1 (1111)
      { inputs: [true, false, false, false], outputs: [true, true, true, true] },
      // 2 (0010) -> -2 (1110)
      { inputs: [false, true, false, false], outputs: [false, true, true, true] },
    ]
  },
  {
    id: 18,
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
       // 3 - 1 = 2 (0011 - 0001 = 0010)
       { inputs: [true, true, false, false, true, false, false, false], outputs: [false, true, false, false, true] },
       // 5 - 5 = 0
       { inputs: [true, false, true, false, true, false, true, false], outputs: [false, false, false, false, true] },
       // 2 - 3 = -1 (1111)
       { inputs: [false, true, false, false, true, true, false, false], outputs: [true, true, true, true, false] },
    ]
  },
  {
    id: 19,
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
    id: 20,
    name: "Simple ALU",
    name_zh: "簡易 ALU (算術邏輯單元)",
    description: "Combine everything! Inputs: A (4-bit), B (4-bit), and OP (Operation Code). If OP is OFF, calculate A + B. If OP is ON, calculate A - B. Use a Multiplexer logic or XOR conditional inversion.",
    description_zh: "整合一切！輸入：A (4位元)、B (4位元) 和 OP (操作碼)。如果 OP 為 OFF，計算 A + B。如果 OP 為 ON，計算 A - B。使用多工器邏輯或 XOR 條件反轉。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.FULL_ADDER, GateType.XOR, GateType.NOT],
    goal: "OP=0: Add, OP=1: Subtract.",
    goal_zh: "OP=0: 加法, OP=1: 減法。",
    inputs: 9, // A(4), B(4), OP(1) -> Let's map OP to last input
    outputs: 5,
    truthTable: [
      // OP=0 (Add): 1 + 1 = 2
      { inputs: [true, false, false, false, true, false, false, false, false], outputs: [false, true, false, false, false] },
      // OP=1 (Sub): 3 - 1 = 2
      { inputs: [true, true, false, false, true, false, false, false, true], outputs: [false, true, false, false, true] },
    ]
  },
  
  // --- Advanced Levels (Sequential Logic & Architecture) ---

  {
    id: 21,
    name: "SR Latch (Memory)",
    name_zh: "SR 鎖存器 (記憶體)",
    description: "Welcome to Sequential Logic! We need to store a bit. Use two NAND gates feeding back into each other to create an SR Latch. S (Set) sets Output to 1. R (Reset) sets Output to 0. (Active Low inputs).",
    description_zh: "歡迎來到時序邏輯！我們需要儲存一個位元。使用兩個互相回授的 NAND 閘來建立 SR 鎖存器。S (Set) 將輸出設為 1。R (Reset) 將輸出設為 0。(低電位觸發)。",
    availableGates: [GateType.INPUT, GateType.OUTPUT, GateType.NAND],
    goal: "Create a circuit that remembers its state.",
    goal_zh: "建立一個能記住狀態的電路。",
    inputs: 2, // Set (In0), Reset (In1) - Treat as Active Low for standard NAND latch
    outputs: 1, // Q
    truthTable: [
      // 11 -> Hold (Initially 0) -> 0
      { inputs: [true, true], outputs: [false] },
      // 01 -> Set (S=0) -> 1
      { inputs: [false, true], outputs: [true] },
      // 11 -> Hold (Keep 1) -> 1
      { inputs: [true, true], outputs: [true] },
      // 10 -> Reset (R=0) -> 0
      { inputs: [true, false], outputs: [false] },
      // 11 -> Hold (Keep 0) -> 0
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
    id: 22,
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
      // Enable 1, Data 1 -> Save 1
      { inputs: [true, true], outputs: [true] },
      // Enable 0, Data 0 -> Ignore Data, Keep 1
      { inputs: [false, false], outputs: [true] },
      // Enable 1, Data 0 -> Save 0
      { inputs: [false, true], outputs: [false] },
      // Enable 0, Data 1 -> Ignore Data, Keep 0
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
    id: 23,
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
      // Write 11
      { inputs: [true, true, true], outputs: [true, true] },
      // Disable, change inputs -> Outputs stay 11
      { inputs: [false, false, false], outputs: [true, true] },
      // Write 01
      { inputs: [true, false, true], outputs: [true, false] },
      // Disable, change inputs -> Outputs stay 01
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
    id: 24,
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
      // Sel=0, A=1010, B=1111 -> Out=1010
      { inputs: [false, true, false, true, true, true, true, true, false], outputs: [false, true, false, true] },
      // Sel=1, A=1010, B=0011 -> Out=0011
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
    id: 25,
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
      // 0 == 0
      { inputs: [false, false, false, false, false, false, false, false], outputs: [true] },
      // 5 (0101) == 5 (0101)
      { inputs: [true, false, true, false, true, false, true, false], outputs: [true] },
      // 5 (0101) != 4 (0100)
      { inputs: [true, false, true, false, false, false, true, false], outputs: [false] },
    ]
  },
  {
    id: 26,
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
      // 1 (0001) -> 2 (00010)
      { inputs: [true, false, false, false], outputs: [false, true, false, false, false] },
      // 3 (0011) -> 6 (00110)
      { inputs: [true, true, false, false], outputs: [false, true, true, false, false] },
      // 8 (1000) -> 16 (10000)
      { inputs: [false, false, false, true], outputs: [false, false, false, false, true] },
    ]
  },
  {
    id: 27,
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
      // 2 * 0 = 0
      { inputs: [false, true, false, false], outputs: [false, false, false, false] },
      // 2 * 2 = 4 (0100)
      { inputs: [false, true, false, true], outputs: [false, false, true, false] },
      // 3 * 2 = 6 (0110)
      { inputs: [true, true, false, true], outputs: [false, true, true, false] },
      // 3 * 3 = 9 (1001)
      { inputs: [true, true, true, true], outputs: [true, false, false, true] },
    ]
  },
  {
    id: 28,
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
      // 000 -> Line 0
      { inputs: [false, false, false], outputs: [true, false, false, false, false, false, false, false] },
      // 101 (5) -> Line 5
      { inputs: [true, false, true], outputs: [false, false, false, false, false, true, false, false] },
      // 111 (7) -> Line 7
      { inputs: [true, true, true], outputs: [false, false, false, false, false, false, false, true] },
    ]
  },
  {
    id: 29,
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
      // 0 -> 1
      { inputs: [false, false, false], outputs: [true, false, false] },
      // 1 -> 2
      { inputs: [true, false, false], outputs: [false, true, false] },
      // 3 (011) -> 4 (100)
      { inputs: [true, true, false], outputs: [false, false, true] },
      // 7 (111) -> 0 (000)
      { inputs: [true, true, true], outputs: [false, false, false] },
    ]
  },
  {
    id: 30,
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
      // Op 00 (Add): 2+2=4
      { inputs: [false, true, false, false, false, true, false, false, false, false], outputs: [false, false, true, false, false] },
      // Op 01 (Sub): 3-1=2
      { inputs: [true, true, false, false, true, false, false, false, true, false], outputs: [false, true, false, false, true] }, // Note carry behavior on sub depends on implementation, usually Cout=1 means no borrow
      // Op 10 (AND): 1100 & 1010 = 1000 (8)
      { inputs: [false, false, true, true, false, true, false, true, false, true], outputs: [false, false, false, true, false] },
      // Op 11 (XOR): 1100 ^ 1010 = 0110 (6)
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
