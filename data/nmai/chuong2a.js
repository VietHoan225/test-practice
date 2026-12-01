window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.chuong2a = [
  // --- THEORY QUESTIONS (18: c2a_001 .. c2a_018) ---
  {
    id: "c2a_001",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo bài giảng Chương 2A, một ngôn ngữ biểu diễn tri thức được cấu thành từ 3 thành phần cơ bản nào?",
    options: [
      "Cú pháp (Syntax), Ngữ nghĩa (Semantics) và Cơ chế lập luận (Inference/Reasoning)",
      "Từ vựng, Ngữ pháp phi ngữ cảnh và Bảng chân lý",
      "Không gian trạng thái, Hàm nối tiếp và Hàm heuristic",
      "Đồ thị có hướng, Bảng xác suất điều kiện và Tập mẫu"
    ],
    correctAnswers: [0],
    explanation: "Slide `2_Propositional Logic` trang 5 định nghĩa: Ngôn ngữ biểu diễn tri thức = Cú pháp + Ngữ nghĩa + Cơ chế lập luận. Phương án [[OPT:1]] thiếu cơ chế lập luận; [[OPT:2]] thuộc tìm kiếm Chương 1; [[OPT:3]] thuộc Mạng Bayes Chương 3."
  },
  {
    id: "c2a_002",
    chapter: "2a",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo slide bài giảng, những tiêu chí nào đánh giá một ngôn ngữ biểu diễn tri thức tốt?",
    options: [
      "Khả năng biểu diễn tốt (cho phép biểu diễn mọi tri thức cần thiết của bài toán)",
      "Hiệu quả (biểu diễn ngắn gọn, suy diễn tốn ít thời gian tính toán và không gian nhớ)",
      "Gần với ngôn ngữ tự nhiên (thuận lợi cho người sử dụng khi mô tả tri thức)",
      "Luôn chuyển đổi được thành bài toán hồi quy tuyến tính"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 6 liệt kê đúng 3 yêu cầu đối với ngôn ngữ biểu diễn tri thức tốt: Khả năng biểu diễn tốt, Hiệu quả, và Gần với ngôn ngữ tự nhiên. Phương án [[OPT:3]] không liên quan."
  },
  {
    id: "c2a_003",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thứ tự ưu tiên thực hiện các phép kết nối logic trong logic mệnh đề (từ cao xuống thấp) theo quy ước trong slide là gì?",
    options: [
      "$\\neg, \\wedge, \\vee, \\Rightarrow, \\Leftrightarrow$",
      "$\\vee, \\wedge, \\neg, \\Rightarrow, \\Leftrightarrow$",
      "$\\Rightarrow, \\Leftrightarrow, \\neg, \\wedge, \\vee$",
      "$\\neg, \\vee, \\wedge, \\Leftrightarrow, \\Rightarrow$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 9 quy ước thứ tự ưu tiên từ cao đến thấp là: $\\neg$ (phủ định) $\\to \\wedge$ (hội) $\\to \\vee$ (tuyển) $\\to \\Rightarrow$ (kéo theo) $\\to \\Leftrightarrow$ (tương đương). Các phương án còn lại sai thứ tự giữa $\\wedge, \\vee$ hoặc $\\Rightarrow, \\Leftrightarrow$."
  },
  {
    id: "c2a_004",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong logic mệnh đề, khái niệm **câu tuyển (clause)** được định nghĩa như thế nào?",
    options: [
      "Là tuyển ($\\vee$) của các literal, có dạng $A_1 \\vee A_2 \\vee \\dots \\vee A_m$ (với $A_i$ là literal dương hoặc literal âm)",
      "Là hội ($\\wedge$) của các biến mệnh đề chỉ mang giá trị dương",
      "Là biểu thức bắt buộc phải chứa ít nhất một phép kéo theo ($\\Rightarrow$)",
      "Là công thức luôn nhận giá trị đúng trong mọi minh họa"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 9 & 14 (`2_Propositional Logic`): một literal là ký hiệu mệnh đề hoặc phủ định của nó; câu tuyển (clause) là tuyển của các literal. Hội của các clause mới là dạng chuẩn tắc hội (CNF)."
  },
  {
    id: "c2a_005",
    chapter: "2a",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Cho một công thức logic $\\alpha$. Những phát biểu nào sau đây về ngữ nghĩa của $\\alpha$ là ĐÚNG?",
    options: [
      "$\\alpha$ là **thỏa được (satisfiable)** nếu tồn tại ít nhất một minh họa làm cho $\\alpha$ đúng",
      "$\\alpha$ là **vững chắc (valid / tautology)** nếu $\\alpha$ đúng trong mọi minh họa",
      "$\\alpha$ là **không thỏa được (unsatisfiable)** nếu $\\alpha$ sai trong mọi minh họa",
      "Mỗi công thức vững chắc đều là không thỏa được"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 11: Thỏa được (đúng trong ít nhất một minh họa, còn gọi là có mô hình), Vững chắc (đúng trong mọi minh họa, ví dụ $P\\vee \\neg P$), Không thỏa được (sai trong mọi minh họa, ví dụ $P\\wedge \\neg P$). Phương án [[OPT:3]] sai vì mọi công thức vững chắc đều thỏa được."
  },
  {
    id: "c2a_006",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo các công thức tương đương cơ bản (Luật De Morgan và khử kéo theo), cặp tương đương nào sau đây là **SAI**?",
    options: [
      "$\\neg(A \\vee B) \\equiv \\neg A \\wedge B$",
      "$A \\Rightarrow B \\equiv \\neg A \\vee B$",
      "$\\neg(A \\wedge B) \\equiv \\neg A \\vee \\neg B$",
      "$A \\Leftrightarrow B \\equiv (A \\Rightarrow B) \\wedge (B \\Rightarrow A)$"
    ],
    correctAnswers: [0],
    explanation: "Theo luật De Morgan (slide trang 12): $\\neg(A \\vee B) \\equiv \\neg A \\wedge \\neg B$ (cả hai vế đều phải có phủ định!). Phương án [[OPT:0]] thiếu dấu phủ định trước $B$. Các phương án [[OPT:1]], [[OPT:2]], [[OPT:3]] đều đúng."
  },
  {
    id: "c2a_007",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thứ tự chuẩn của 5 bước biến đổi một công thức **logic mệnh đề** bất kỳ về dạng chuẩn tắc hội (CNF) là gì?",
    options: [
      "Khử $\\Leftrightarrow$ $\\to$ Khử $\\Rightarrow$ $\\to$ Áp dụng De Morgan đưa $\\neg$ vào sát biến $\\to$ Khử $\\neg\\neg$ $\\to$ Áp dụng luật phân phối $\\vee$ qua $\\wedge$",
      "Áp dụng luật phân phối $\\wedge$ qua $\\vee$ $\\to$ Khử $\\Rightarrow$ $\\to$ Khử $\\Leftrightarrow$ $\\to$ Áp dụng De Morgan",
      "Khử $\\neg\\neg$ $\\to$ Áp dụng De Morgan $\\to$ Khử $\\Rightarrow$ $\\to$ Khử $\\Leftrightarrow$",
      "Khử $\\Rightarrow$ $\\to$ Skolemization $\\to$ Loại bỏ $\\forall$ $\\to$ Khử $\\Leftrightarrow$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 15 (`2_Propositional Logic`) nêu 5 bước: (1) Khử $\\Leftrightarrow$, (2) Khử $\\Rightarrow$, (3) Chuyển $\\neg$ vào sát ký hiệu mệnh đề bằng De Morgan, (4) Khử phủ định kép $\\neg(\\neg A)\\equiv A$, (5) Áp dụng luật phân phối $A \\vee (B \\wedge C) \\equiv (A \\vee B) \\wedge (A \\vee C)$. [[OPT:3]] sai vì Skolemization và $\\forall$ thuộc logic vị từ."
  },
  {
    id: "c2a_008",
    chapter: "2a",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Về hai tính chất của một thủ tục suy diễn logic — **Đúng đắn (Soundness)** và **Đầy đủ (Completeness)** — những phát biểu nào sau đây là chính xác?",
    options: [
      "Thủ tục suy diễn là **đúng đắn** nếu mọi kết luận nó rút ra đều thực sự là hệ quả logic của tập tiền đề (KB)",
      "Thủ tục suy diễn là **đầy đủ** nếu nó có khả năng tìm ra mọi hệ quả logic của KB",
      "Phương pháp dùng bảng chân lý trong logic mệnh đề vừa đúng đắn vừa đầy đủ, nhưng có độ phức tạp tính toán lớn",
      "Phương pháp dùng bảng chân lý có thể áp dụng trực tiếp cho mọi bài toán trong logic vị từ cấp 1"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 22–23 (`2_Propositional Logic`): Đúng đắn nếu kết luận là hệ quả logic của điều kiện; Đầy đủ nếu tìm ra mọi hệ quả logic của điều kiện; bảng chân lý đúng đắn và đầy đủ trong logic mệnh đề nhưng tốn $2^n$ dòng. Phương án [[OPT:3]] sai vì logic vị từ có biến nhận vô số giá trị."
  },
  {
    id: "c2a_009",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Quy tắc suy diễn nào cho phép từ hai tiền đề $\\alpha \\Rightarrow \\beta$ và $\\neg \\beta$ rút ra kết luận $\\neg \\alpha$?",
    options: [
      "Luật Modus Tollens",
      "Luật Modus Ponens",
      "Luật bắc cầu",
      "Phép giải đơn vị"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 24: Modus Tollens là $\\frac{\\alpha \\Rightarrow \\beta,\\; \\neg\\beta}{\\neg\\alpha}$. Modus Ponens là $\\frac{\\alpha \\Rightarrow \\beta,\\; \\alpha}{\\beta}$; Luật bắc cầu là $\\frac{\\alpha\\Rightarrow\\beta,\\;\\beta\\Rightarrow\\gamma}{\\alpha\\Rightarrow\\gamma}$; Phép giải đơn vị là $\\frac{\\alpha\\vee\\beta,\\;\\neg\\beta}{\\alpha}$."
  },
  {
    id: "c2a_010",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Quy tắc **Phép giải (Resolution)** trong logic mệnh đề phát biểu như thế nào?",
    options: [
      "Từ $\\alpha \\vee \\beta$ và $\\neg \\beta \\vee \\gamma$ suy ra $\\alpha \\vee \\gamma$",
      "Từ $\\alpha \\wedge \\beta$ và $\\neg \\beta \\wedge \\gamma$ suy ra $\\alpha \\wedge \\gamma$",
      "Từ $\\alpha \\Rightarrow \\beta$ và $\\alpha$ suy ra $\\beta$",
      "Từ $\\alpha \\vee \\beta$ và $\\beta$ suy ra $\\alpha$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 26: Phép giải (Resolution) là $\\frac{\\alpha \\vee \\beta,\\; \\neg\\beta \\vee \\gamma}{\\alpha \\vee \\gamma}$. Hai literal đối ngẫu ($\\beta$ và $\\neg\\beta$) triệt tiêu nhau trong phép tuyển, không phải phép hội ([[OPT:1]] sai) hay hai literal cùng dấu ([[OPT:3]] sai)."
  },
  {
    id: "c2a_011",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Ký hiệu $KB \\vdash \\alpha$ trong suy diễn logic biểu thị điều gì?",
    options: [
      "$\\alpha$ được suy diễn (là hệ quả) từ cơ sở tri thức $KB$",
      "$\\alpha$ mâu thuẫn với cơ sở tri thức $KB$",
      "$\\alpha$ là một hằng logic luôn sai",
      "$KB$ là tập con thực sự của $\\alpha$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 22 (`2_Propositional Logic`): $KB$ là cơ sở tri thức (tập các công thức đã có), và ký hiệu $KB \\vdash \\alpha$ biểu thị $\\alpha$ được suy diễn (là hệ quả) từ $KB$."
  },
  {
    id: "c2a_012",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Theo quy ước cú pháp trong slide trang 8–9 (`2_Propositional Logic`), phát biểu nào sau đây phân biệt đúng **câu đơn (atomic)**, **literal dương** và **literal âm**?",
    options: [
      "Ký hiệu mệnh đề $P$ là câu đơn (và là literal dương); $\\neg P$ là literal âm (câu phức hợp)",
      "Cả $P$ và $\\neg P$ đều là câu đơn nguyên tử",
      "Chỉ công thức có dạng $P \\wedge Q$ mới được gọi là literal",
      "Hằng logic $\\text{True}$ không phải là một công thức hợp lệ trong logic mệnh đề",
      "Biểu thức $P \\Rightarrow Q$ là một câu tuyển (clause)"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 8–9: Các ký hiệu chân lý (`True`, `False`) và các biến mệnh đề (`P, Q`) là công thức, trong đó các ký hiệu mệnh đề đơn lẻ là *câu đơn*; $P$ là literal dương, $\\neg P$ là literal âm. [[OPT:4]] sai vì câu tuyển có dạng $A_1 \\vee \\dots \\vee A_m$."
  },
  {
    id: "c2a_013",
    chapter: "2a",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong các luật giao hoán, kết hợp và phân phối của logic mệnh đề (slide trang 13), những đẳng thức nào sau đây là ĐÚNG?",
    options: [
      "$A \\wedge (B \\vee C) \\equiv (A \\wedge B) \\vee (A \\wedge C)$",
      "$A \\vee (B \\wedge C) \\equiv (A \\vee B) \\wedge (A \\vee C)$",
      "$(A \\vee B) \\vee C \\equiv A \\vee (B \\vee C)$",
      "$A \\Rightarrow B \\equiv B \\Rightarrow A$ (luật giao hoán của phép kéo theo)"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 13: Phép hội $\\wedge$ và phép tuyển $\\vee$ có tính giao hoán, kết hợp và phân phối lẫn nhau ([[OPT:0]], [[OPT:1]], [[OPT:2]] đều đúng). [[OPT:3]] sai vì phép kéo theo $\\Rightarrow$ KHÔNG có tính giao hoán (ví dụ $T\\Rightarrow F$ là $F$, còn $F\\Rightarrow T$ là $T$)."
  },
  {
    id: "c2a_014",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Theo định nghĩa trong slide trang 21 (`2_Propositional Logic`), khi nào công thức $H$ được gọi là **hệ quả logic (logical entailment)** của tập công thức $G = \\{G_1, \\dots, G_m\\}$?",
    options: [
      "Khi trong bất kỳ minh họa nào mà tất cả các công thức trong $G$ đều đúng thì $H$ cũng đúng",
      "Khi tồn tại ít nhất một minh họa làm cho cả $G$ và $H$ cùng đúng",
      "Khi $H$ đúng trong mọi minh họa bất kể giá trị chân lý của $G$",
      "Khi $G$ và $H$ chứa đúng cùng một tập hợp biến mệnh đề"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 21 định nghĩa: $H$ là hệ quả logic của $G$ nếu mọi mô hình (minh họa làm đúng) của $G$ đều làm $H$ đúng. Phương án [[OPT:1]] quá yếu (chỉ là tính nhất quán/thỏa được đồng thời); [[OPT:2]] là điều kiện vững chắc của riêng $H$."
  },
  {
    id: "c2a_015",
    chapter: "2a",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Xét các quy tắc suy diễn chuẩn trong logic mệnh đề (slide trang 24–25). Những cặp (Tiền đề $\\to$ Kết luận) nào sau đây là HỢP LỆ?",
    options: [
      "Luật loại trừ và: Từ $\\alpha_1 \\wedge \\dots \\wedge \\alpha_i \\wedge \\dots \\wedge \\alpha_m$ suy ra $\\alpha_i$",
      "Luật nhập đề hoặc: Từ $\\alpha_i$ suy ra $\\alpha_1 \\vee \\dots \\vee \\alpha_i \\vee \\dots \\vee \\alpha_m$",
      "Luật bắc cầu: Từ $\\alpha \\Rightarrow \\beta$ và $\\beta \\Rightarrow \\gamma$ suy ra $\\alpha \\Rightarrow \\gamma$",
      "Khẳng định hệ quả: Từ $\\alpha \\Rightarrow \\beta$ và $\\beta$ suy ra $\\alpha$",
      "Phủ định giả thiết: Từ $\\alpha \\Rightarrow \\beta$ và $\\neg \\alpha$ suy ra $\\neg \\beta$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 24–25: Loại trừ và, Nhập đề hoặc và Luật bắc cầu đều đúng đắn. Còn [[OPT:3]] (khẳng định hệ quả) và [[OPT:4]] (phủ định giả thiết) là hai ngụy biện kinh điển: khi $\\alpha=F, \\beta=T$ thì $\\alpha\\Rightarrow\\beta$ đúng và $\\beta$ đúng (hoặc $\\neg\\alpha$ đúng) nhưng $\\alpha$ sai (hoặc $\\neg\\beta$ sai)!"
  },
  {
    id: "c2a_016",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Sự khác nhau giữa **Phép giải đơn vị (Unit Resolution)** và **Phép giải tổng quát (Resolution)** trên slide trang 26 là gì?",
    options: [
      "Phép giải đơn vị giải một câu tuyển $\\alpha \\vee \\beta$ với một câu đơn $\\neg \\beta$ để ra $\\alpha$; phép giải tổng quát giải hai câu tuyển $\\alpha \\vee \\beta$ và $\\neg \\beta \\vee \\gamma$ để ra $\\alpha \\vee \\gamma$",
      "Phép giải đơn vị chỉ áp dụng khi có dấu kéo theo $\\Rightarrow$",
      "Phép giải tổng quát luôn xóa toàn bộ các biến khỏi câu kết quả",
      "Phép giải đơn vị không phải là trường hợp riêng của phép giải tổng quát"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 26: Phép giải đơn vị có dạng $\\frac{\\alpha\\vee\\beta,\\;\\neg\\beta}{\\alpha}$ (một vế là literal đơn $\\neg\\beta$), thực chất là trường hợp riêng của phép giải tổng quát $\\frac{\\alpha\\vee\\beta,\\;\\neg\\beta\\vee\\gamma}{\\alpha\\vee\\gamma}$ khi $\\gamma$ rỗng."
  },
  {
    id: "c2a_017",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Khi sử dụng phương pháp **bảng chân lý (Truth Table)** để kiểm tra $KB \\vdash \\alpha$ trong bài toán có $n$ biến mệnh đề khác nhau, độ phức tạp thời gian theo trường hợp xấu nhất là bao nhiêu và tại sao?",
    options: [
      "$O(2^n)$ vì phải xét tất cả $2^n$ tổ hợp giá trị chân lý (minh họa) có thể của $n$ biến nhị phân",
      "$O(n^2)$ vì chỉ cần so sánh từng cặp biến với nhau",
      "$O(n \\log n)$ nhờ sắp xếp thứ tự ưu tiên phép toán",
      "$O(1)$ vì bảng chân lý chỉ có 4 dòng cố định"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 23 nhận xét phương pháp bảng chân lý có \"độ phức tạp tính toán lớn\": mỗi biến có 2 giá trị `{True, False}`, nên $n$ biến tạo thành $2^n$ minh họa khác nhau (hàm mũ theo số biến)."
  },
  {
    id: "c2a_018",
    chapter: "2a",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Đúng hay Sai: Với hai công thức logic mệnh đề $\\alpha$ và $\\beta$, phát biểu \"$\\beta$ là hệ quả logic của $\\alpha$ ($\\{\\alpha\\} \\models \\beta$)\" tương đương với \"$(\\alpha \\Rightarrow \\beta)$ là công thức vững chắc (valid)\"?",
    options: [
      "Đúng — vì mọi minh họa làm $\\alpha$ đúng đều làm $\\beta$ đúng, còn các minh họa làm $\\alpha$ sai tự động làm $\\alpha\\Rightarrow\\beta$ đúng",
      "Sai — vì $\\alpha \\Rightarrow \\beta$ chỉ cần thỏa được (đúng ở một minh họa) là đủ"
    ],
    correctAnswers: [0],
    explanation: "Theo Định lý suy diễn: $\\alpha\\Rightarrow\\beta$ sai duy nhất khi $\\alpha=T$ và $\\beta=F$. Nếu mọi mô hình của $\\alpha$ đều làm $\\beta=T$ thì không bao giờ xảy ra $(\\alpha=T, \\beta=F)$, nên $\\alpha\\Rightarrow\\beta$ đúng trong mọi minh họa (vững chắc)."
  },
  // --- EXERCISE QUESTIONS (17: c2a_019 .. c2a_035) ---
  {
    id: "c2a_019",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho mệnh đề $P$: \"Paris là thủ đô của nước Pháp\" (Đúng) và $Q$: \"Hằng số $\\pi$ là số nguyên\" (Sai). Giá trị chân lý của công thức $(P \\Rightarrow Q) \\vee (\\neg P \\Leftrightarrow Q)$ là gì?",
    options: [
      "Đúng (True)",
      "Sai (False)",
      "Không xác định vì thiếu biến $R$",
      "Vừa đúng vừa sai"
    ],
    correctAnswers: [0],
    explanation: "Ta có $P = T, Q = F$. Khi đó $P \\Rightarrow Q$ là $T \\Rightarrow F = F$. Còn $\\neg P = F$, nên $\\neg P \\Leftrightarrow Q$ là $F \\Leftrightarrow F = T$. Do đó $(P\\Rightarrow Q) \\vee (\\neg P \\Leftrightarrow Q) = F \\vee T = T$ (Đúng)."
  },
  {
    id: "c2a_020",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho cơ sở tri thức $KB$ gồm: (1) $Q \\wedge S \\Rightarrow G \\wedge H$; (2) $P \\Rightarrow Q$; (3) $R \\Rightarrow S$; (4) $P$; (5) $R$ (Bài tập 2, slide trang 28). Chuỗi quy tắc suy diễn nào chứng minh đúng $KB \\vdash G$?",
    options: [
      "Modus Ponens (2,4)$\\to Q$; Modus Ponens (3,5)$\\to S$; Nhập đề và $\\to Q\\wedge S$; Modus Ponens với (1)$\\to G\\wedge H$; Loại trừ và $\\to G$",
      "Modus Tollens (2,4)$\\to \\neg Q$; Phép giải với (1)$\\to G$",
      "Modus Ponens (1,4)$\\to G\\wedge H$; Loại trừ và $\\to G$",
      "Luật bắc cầu (2,3)$\\to P\\Rightarrow S$; Modus Ponens với (5)$\\to G$"
    ],
    correctAnswers: [0],
    explanation: "Theo đúng trình tự suy diễn trên slide trang 28: từ (2) $P\\Rightarrow Q$ và (4) $P$ dùng Modus Ponens suy ra $Q$; từ (3) $R\\Rightarrow S$ và (5) $R$ dùng Modus Ponens suy ra $S$; dùng Luật nhập đề và suy ra $Q\\wedge S$; dùng Modus Ponens với (1) suy ra $G\\wedge H$; cuối cùng dùng Luật loại trừ và thu được $G$."
  },
  {
    id: "c2a_021",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Áp dụng thứ tự ưu tiên các phép kết nối ($\\neg \\to \\wedge \\to \\vee \\to \\Rightarrow \\to \\Leftrightarrow$), biểu thức $\\neg P \\wedge Q \\Rightarrow R \\vee S$ tương đương với cách đặt ngoặc đầy đủ nào?",
    options: [
      "$((\\neg P) \\wedge Q) \\Rightarrow (R \\vee S)$",
      "$\\neg (P \\wedge (Q \\Rightarrow R)) \\vee S$",
      "$(\\neg (P \\wedge Q)) \\Rightarrow (R \\vee S)$",
      "$(\\neg P) \\wedge (Q \\Rightarrow R) \\vee S$"
    ],
    correctAnswers: [0],
    explanation: "Phép $\\neg$ ưu tiên cao nhất nên gắn vào $P$ thành $(\\neg P)$. Tiếp đến $\\wedge$ cao hơn $\\vee$, và cả hai đều cao hơn $\\Rightarrow$. Vì vậy vế trái là $((\\neg P) \\wedge Q)$ và vế phải là $(R \\vee S)$."
  },
  {
    id: "c2a_022",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Đúng hay Sai (Bài tập 3, slide trang 18): Đẳng thức tương đương logic $(P \\Leftrightarrow Q) \\equiv (P \\wedge Q) \\vee (\\neg P \\wedge \\neg Q)$ luôn đúng với mọi cặp giá trị chân lý của $P$ và $Q$?",
    options: [
      "Đúng — vì $P \\Leftrightarrow Q$ đúng khi và chỉ khi $P$ và $Q$ cùng đúng ($P \\wedge Q$) hoặc cùng sai ($\\neg P \\wedge \\neg Q$)",
      "Sai — vì khi $P = \\text{False}$ và $Q = \\text{False}$ thì $(P \\Leftrightarrow Q)$ có giá trị False"
    ],
    correctAnswers: [0],
    explanation: "Lập bảng chân lý 4 dòng: $(T,T)\\to T$, $(T,F)\\to F$, $(F,T)\\to F$, $(F,F)\\to T$. Cả hai vế cho cùng 4 giá trị chân lý y hệt nhau nên đẳng thức hoàn toàn Đúng."
  },
  {
    id: "c2a_023",
    chapter: "2a",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Trong các công thức logic mệnh đề dưới đây (trích Bài tập 2, slide trang 17), những công thức nào là **vững chắc (valid)**?",
    options: [
      "$(P \\wedge Q) \\Rightarrow P$",
      "$\\neg P \\Rightarrow (P \\Rightarrow Q)$",
      "$\\neg (P \\Rightarrow Q) \\Rightarrow \\neg Q$",
      "$(P \\vee Q) \\Rightarrow (P \\wedge Q)$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra: ([[OPT:0]]) $P\\wedge Q$ đúng thì $P$ chắc chắn đúng -> vững chắc. ([[OPT:1]]) $\\neg P$ đúng tức $P$ sai, khi đó $P\\Rightarrow Q$ luôn đúng -> vững chắc. ([[OPT:2]]) $\\neg(P\\Rightarrow Q) \\equiv P \\wedge \\neg Q$, từ đó kéo theo $\\neg Q$ luôn đúng -> vững chắc. ([[OPT:3]]) sai khi $P=T, Q=F$."
  },
  {
    id: "c2a_024",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Chuẩn hóa công thức logic mệnh đề sau (Bài tập 4, slide trang 19) về dạng chuẩn tắc hội (CNF): $$(P \\Rightarrow Q) \\vee \\neg(R \\vee \\neg S)$$",
    options: [
      "$(\\neg P \\vee Q \\vee \\neg R) \\wedge (\\neg P \\vee Q \\vee S)$",
      "$(\\neg P \\vee Q \\vee R) \\wedge (\\neg P \\vee Q \\vee \\neg S)$",
      "$(P \\vee Q \\vee \\neg R) \\wedge (P \\vee Q \\vee S)$",
      "$(\\neg P \\wedge Q) \\vee (\\neg R \\wedge S)$"
    ],
    correctAnswers: [0],
    explanation: "Biến đổi từng bước: (1) Khử kéo theo: $(\\neg P \\vee Q) \\vee \\neg(R \\vee \\neg S)$. (2) De Morgan & khử phủ định kép: $(\\neg P \\vee Q) \\vee (\\neg R \\wedge S)$. (3) Phân phối $\\vee$ qua $\\wedge$: $(\\neg P \\vee Q \\vee \\neg R) \\wedge (\\neg P \\vee Q \\vee S)$."
  },
  {
    id: "c2a_025",
    chapter: "2a",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Cho minh họa $\\mathcal{I} = \\{P \\leftarrow \\text{False}, Q \\leftarrow \\text{True}, R \\leftarrow \\text{False}\\}$. Những công thức nào sau đây nhận $\\mathcal{I}$ làm **mô hình (model)**?",
    options: [
      "$(P \\wedge Q) \\vee \\neg R$",
      "$P \\Rightarrow (Q \\wedge R)$",
      "$(P \\vee \\neg Q) \\wedge \\neg R$",
      "$Q \\Rightarrow (P \\wedge R)$"
    ],
    correctAnswers: [0, 1],
    explanation: "Thay $P=F, Q=T, R=F$: ([[OPT:0]]) $(F\\wedge T) \\vee \\neg F = F \\vee T = T$; ([[OPT:1]]) $F \\Rightarrow (T \\wedge F) = F \\Rightarrow F = T$. Còn ([[OPT:2]]) $(F\\vee F)\\wedge T = F$ và ([[OPT:3]]) $T \\Rightarrow F = F$ đều sai trong $\\mathcal{I}$."
  },
  {
    id: "c2a_026",
    chapter: "2a",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Kiểm tra tính **vững chắc** của các công thức còn lại trong Bài tập 2 (slide trang 17). Những công thức nào sau đây ĐÚNG trong mọi minh họa?",
    options: [
      "$\\neg (P \\Rightarrow Q) \\Rightarrow P$",
      "$\\neg P \\wedge (P \\vee Q) \\Rightarrow Q$",
      "$(P \\Rightarrow Q) \\wedge (Q \\Rightarrow R) \\Rightarrow (P \\Rightarrow R)$",
      "$(P \\Rightarrow Q) \\Rightarrow (Q \\Rightarrow P)$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "([[OPT:0]]) $\\neg(P\\Rightarrow Q) \\equiv P\\wedge\\neg Q \\implies P$ đúng. ([[OPT:1]]) $\\neg P\\wedge(P\\vee Q) \\equiv (\\neg P\\wedge P)\\vee(\\neg P\\wedge Q) \\equiv \\neg P\\wedge Q \\implies Q$ đúng. ([[OPT:2]]) là tính bắc cầu của phép kéo theo -> vững chắc. ([[OPT:3]]) sai khi $P=F, Q=T$ (vế trái $T$, vế phải $F$)."
  },
  {
    id: "c2a_027",
    chapter: "2a",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Dựa vào Bài tập 3 (slide trang 18), những đẳng thức logic nào sau đây ĐÚNG với mọi $P, Q$?",
    options: [
      "$\\neg P \\Leftrightarrow Q \\equiv P \\Leftrightarrow \\neg Q$",
      "$\\neg (P \\Leftrightarrow Q) \\equiv \\neg P \\Leftrightarrow Q$",
      "$\\neg (P \\Leftrightarrow Q) \\equiv (P \\wedge \\neg Q) \\vee (\\neg P \\wedge Q)$",
      "$\\neg (P \\Leftrightarrow Q) \\equiv \\neg P \\Leftrightarrow \\neg Q$",
      "$(P \\Leftrightarrow Q) \\equiv (P \\Rightarrow Q) \\wedge (\\neg P \\Rightarrow \\neg Q)$"
    ],
    correctAnswers: [0, 1, 2, 4],
    explanation: "Kiểm tra: $\\neg P \\Leftrightarrow Q$ đúng khi $P, Q$ trái dấu, trùng với $P\\Leftrightarrow \\neg Q$ ([[OPT:0]] đúng) và trùng với $\\neg(P\\Leftrightarrow Q)$ ([[OPT:1]] và [[OPT:2]] đúng). Ngoài ra $\\neg P\\Rightarrow \\neg Q \\equiv Q\\Rightarrow P$, nên [[OPT:4]] đúng. [[OPT:3]] sai vì $\\neg P \\Leftrightarrow \\neg Q \\equiv P \\Leftrightarrow Q$ (cùng dấu chứ không phải trái dấu)."
  },
  {
    id: "c2a_028",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Xét ví dụ suy diễn bằng bảng chân lý ở slide trang 23: $KB = \\{A \\vee C,\\; B \\vee \\neg C\\}$ và $\\alpha = A \\vee B$. Trong bảng chân lý gồm $8$ minh họa của $(A, B, C)$, có bao nhiêu minh họa là **mô hình của $KB$** và giá trị của $\\alpha$ tại các minh họa đó thế nào?",
    options: [
      "Có đúng $4$ minh họa làm $KB$ đúng, và tại cả $4$ minh họa đó $\\alpha = A \\vee B$ đều Đúng ($\\implies KB \\models \\alpha$)",
      "Có $6$ minh họa làm $KB$ đúng, trong đó có $1$ minh họa làm $\\alpha$ Sai",
      "Chỉ có $2$ minh họa làm $KB$ đúng và tại đó $\\alpha$ đều Sai",
      "Có $4$ minh họa làm $KB$ đúng nhưng $\\alpha$ chỉ đúng ở $3$ minh họa"
    ],
    correctAnswers: [0],
    explanation: "Thử cả 8 bộ $(A,B,C)$: (T,T,T), (T,T,F), (T,F,T), (T,F,F), (F,T,T), (F,T,F), (F,F,T), (F,F,F). Để $KB$ đúng: nếu $C=T$ thì cần $B=T$ (có 2 bộ $(T,T,T), (F,T,T)$); nếu $C=F$ thì cần $A=T$ (có 2 bộ $(T,T,F), (T,F,F)$). Tổng cộng có 4 mô hình của $KB$, và ở cả 4 bộ đó đều có ít nhất $A=T$ hoặc $B=T$ nên $A\\vee B = T$."
  },
  {
    id: "c2a_029",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Để chứng minh $\\{A \\vee B,\\; \\neg B\\} \\vdash A$ (Bài tập 1 mục 4, slide trang 27) bằng quy tắc suy diễn trực tiếp, ta áp dụng quy tắc nào?",
    options: [
      "Phép giải đơn vị (Unit Resolution)",
      "Luật Modus Ponens",
      "Luật nhập đề và",
      "Luật loại trừ phủ định kép"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 26–27: Từ tuyển $A \\vee B$ và $\\neg B$, phép giải đơn vị triệt tiêu $B$ và $\\neg B$ để rút ra ngay $A$. (Lưu ý cũng có thể biến đổi $A \\vee B \\equiv \\neg B \\Rightarrow A$ rồi dùng Modus Ponens, nhưng quy tắc trực tiếp trên cặp câu tuyển này là Phép giải đơn vị)."
  },
  {
    id: "c2a_030",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Đưa công thức chứa phép kéo theo lồng nhau $(A \\Rightarrow B) \\Rightarrow C$ về dạng chuẩn tắc hội (CNF):",
    options: [
      "$(A \\vee C) \\wedge (\\neg B \\vee C)$",
      "$(\\neg A \\vee B \\vee C)$",
      "$(A \\wedge \\neg B) \\vee C$",
      "$(\\neg A \\vee C) \\wedge (B \\vee C)$"
    ],
    correctAnswers: [0],
    explanation: "Bước 1 khử $\\Rightarrow$ trong ngoặc: $(\\neg A \\vee B) \\Rightarrow C$. Bước 2 khử $\\Rightarrow$ ngoài: $\\neg(\\neg A \\vee B) \\vee C$. Bước 3 De Morgan & khử $\\neg\\neg$: $(A \\wedge \\neg B) \\vee C$. Bước 4 phân phối $\\vee$ qua $\\wedge$: $(A \\vee C) \\wedge (\\neg B \\vee C)$."
  },
  {
    id: "c2a_031",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Chuyển công thức $P \\Leftrightarrow (Q \\wedge R)$ về dạng chuẩn tắc hội (CNF) đầy đủ:",
    options: [
      "$(\\neg P \\vee Q) \\wedge (\\neg P \\vee R) \\wedge (\\neg Q \\vee \\neg R \\vee P)$",
      "$(\\neg P \\vee Q \\vee R) \\wedge (P \\vee \\neg Q \\vee \\neg R)$",
      "$(P \\vee Q) \\wedge (P \\vee R) \\wedge (\\neg Q \\vee \\neg R \\vee \\neg P)$",
      "$(\\neg P \\wedge Q \\wedge R) \\vee (P \\wedge \\neg Q)$"
    ],
    correctAnswers: [0],
    explanation: "Bước 1 khử $\\Leftrightarrow$: $(P \\Rightarrow (Q \\wedge R)) \\wedge ((Q \\wedge R) \\Rightarrow P)$. Bước 2 khử $\\Rightarrow$: $(\\neg P \\vee (Q \\wedge R)) \\wedge (\\neg(Q \\wedge R) \\vee P)$. Bước 3 phân phối vế trái & De Morgan vế phải: $(\\neg P \\vee Q) \\wedge (\\neg P \\vee R) \\wedge (\\neg Q \\vee \\neg R \\vee P)$."
  },
  {
    id: "c2a_032",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Cho KB gồm 6 clause (Ví dụ slide trang 53–54): (1) $\\neg A \\vee \\neg B \\vee P$; (2) $\\neg C \\vee \\neg D \\vee P$; (3) $\\neg E \\vee C$; (4) $A$; (5) $E$; (6) $D$. Để chứng minh $KB \\vdash P$ bằng phép giải và phản chứng, ta thêm (7) $\\neg P$. Chuỗi phép giải nào sau đây dẫn tới mâu thuẫn (`False`)?",
    options: [
      "Giải (2) và (7) $\\to \\neg C \\vee \\neg D$; giải tiếp với (6) $D \\to \\neg C$; giải với (3) $\\neg E \\vee C \\to \\neg E$; giải với (5) $E \\to \\text{False}$",
      "Giải (1) và (7) $\\to \\neg A \\vee \\neg B$; giải tiếp với (4) $A \\to \\neg B$; dừng tại $\\neg B$ vì $\\neg B = \\text{False}$",
      "Giải (3) và (5) $\\to C$; giải với (6) $D \\to C \\wedge D$; kết luận $\\text{False}$",
      "Giải (4) và (7) $\\to A \\vee \\neg P$"
    ],
    correctAnswers: [0],
    explanation: "Nhánh (1)+(7)+(4) chỉ ra $\\neg B$ và dừng vì không có $B$ trong KB ([[OPT:1]] sai ở chỗ kết luận $\\neg B = \\text{False}$!). Nhánh đúng là (2)+(7) $\\to \\neg C\\vee \\neg D$ (8); (8)+(6) $\\to \\neg C$ (9); (9)+(3) $\\to \\neg E$ (10); (10)+(5) $\\to \\text{False}$ (mâu thuẫn!)."
  },
  {
    id: "c2a_033",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    question: "Cho cơ sở tri thức mệnh đề $KB = \\{A \\Rightarrow B,\\; B \\Rightarrow \\neg C,\\; C \\vee D,\\; A\\}$. Bằng các quy tắc suy diễn (hoặc phép giải), kết luận chắc chắn nào sau đây rút ra được từ $KB$?",
    options: [
      "$D$ (vì $A \\to B \\to \\neg C$, kết hợp $C \\vee D$ rút ra $D$)",
      "$\\neg D$",
      "$C$",
      "$\\neg B$"
    ],
    correctAnswers: [0],
    explanation: "Từ $A$ và $A\\Rightarrow B$ (Modus Ponens) suy ra $B$. Từ $B$ và $B\\Rightarrow \\neg C$ (Modus Ponens) suy ra $\\neg C$. Cuối cùng giải đơn vị $\\neg C$ với $C \\vee D$ thu được $D$."
  },
  {
    id: "c2a_034",
    chapter: "2a",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Phân loại ngữ nghĩa của các công thức logic mệnh đề sau. Những nhận định nào sau đây là ĐÚNG?",
    options: [
      "Công thức $(P \\Rightarrow Q) \\wedge P \\wedge \\neg Q$ là **không thỏa được (unsatisfiable)**",
      "Công thức $(P \\Rightarrow Q) \\vee (Q \\Rightarrow P)$ là **vững chắc (valid)**",
      "Công thức $(P \\Leftrightarrow Q) \\wedge (P \\wedge \\neg Q)$ là **thỏa được** khi $P=T, Q=F$",
      "Công thức $(P \\wedge \\neg P) \\Rightarrow Q$ là **vững chắc (valid)**"
    ],
    correctAnswers: [0, 1, 3],
    explanation: "([[OPT:0]]) $(P\\Rightarrow Q)$ sai khi $P=T, Q=F$; nhưng vế $P\\wedge\\neg Q$ chỉ đúng khi $P=T, Q=F$ $\\implies$ hai vế không bao giờ cùng đúng -> không thỏa được. ([[OPT:1]]) Nếu $P\\Rightarrow Q$ sai ($P=T, Q=F$) thì $Q\\Rightarrow P$ ($F\\Rightarrow T$) lại đúng $\\implies$ luôn đúng trong mọi minh họa -> vững chắc. ([[OPT:3]]) $P\\wedge\\neg P$ luôn sai nên phép kéo theo luôn đúng -> vững chắc. ([[OPT:2]]) sai vì $P\\Leftrightarrow Q$ sai khi $P=T, Q=F$."
  },
  {
    id: "c2a_035",
    chapter: "2a",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    question: "Một hệ thống giám sát có các quy tắc:\n(1) Nếu máy chủ quá tải ($O$) thì CPU vượt ngưỡng ($C$): $O \\Rightarrow C$.\n(2) Nếu CPU vượt ngưỡng ($C$) hoặc RAM đầy ($M$) thì đèn cảnh báo bật ($W$): $(C \\vee M) \\Rightarrow W$.\n(3) Hiện tại đèn cảnh báo đang TẮT ($\\neg W$).\nNếu biểu diễn toàn bộ KB về clause và chứng minh bằng phép giải, kết luận nào sau đây là ĐÚNG?",
    options: [
      "Suy ra $\\neg C$, $\\neg M$ và $\\neg O$ (máy chủ không quá tải và RAM không đầy)",
      "Chỉ suy ra được $\\neg M$, không suy ra được $\\neg O$",
      "KB bị mâu thuẫn sẵn nên suy ra được cả $O$ và $\\neg O$",
      "Suy ra được $O \\wedge \\neg M$"
    ],
    correctAnswers: [0],
    explanation: "Đổi (2) về clause: $(C\\vee M)\\Rightarrow W \\equiv (\\neg C\\wedge \\neg M)\\vee W \\equiv (\\neg C\\vee W)\\wedge(\\neg M\\vee W)$. Giải với $\\neg W$ (3) thu được cả $\\neg C$ và $\\neg M$. Tiếp tục giải $\\neg C$ với $\\neg O \\vee C$ (từ 1) thu được $\\neg O$. Vậy $\\neg C, \\neg M, \\neg O$ đều đúng."
  }
];

