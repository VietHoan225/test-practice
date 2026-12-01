window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.chuong2b = [
  // --- THEORY QUESTIONS (22: c2b_001 .. c2b_022) ---
  {
    id: "c2b_001",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi biểu diễn tri thức bằng **logic vị từ cấp 1**, vì sao lượng từ phổ quát ($\\forall$) thường đi kèm phép kéo theo ($\\Rightarrow$) trong khi lượng từ tồn tại ($\\exists$) thường đi kèm phép hội ($\\wedge$)?",
    options: [
      "Vì $\\forall x(P(x) \\Rightarrow Q(x))$ chỉ khẳng định $Q(x)$ cho các $x$ thuộc lớp $P(x)$ (nếu viết $\\forall x(P(x) \\wedge Q(x))$ sẽ ép mọi đối tượng trong vũ trụ đều là $P$); còn $\\exists x(P(x) \\wedge Q(x))$ khẳng định có ít nhất một đối tượng vừa thỏa $P$ vừa thỏa $Q$",
      "Vì cú pháp logic vị từ cấm viết $\\forall x(P(x) \\wedge Q(x))$ và $\\exists x(P(x) \\Rightarrow Q(x))$",
      "Vì lượng từ $\\forall$ tương đương phép tuyển $\\vee$, còn $\\exists$ tương đương phép hội $\\wedge$",
      "Vì phép kéo theo chỉ có nghĩa khi dùng với $\\forall$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 15 (`2_Predicate Logic`): Nếu viết $\\exists x(Student(x) \\Rightarrow Inside(x, P501))$ thì chỉ cần tồn tại một cái bàn (không phải sinh viên, $Student=False$) cũng làm phép kéo theo đúng, nên sai ý nghĩa! Ngược lại nếu viết $\\forall x(Elephant(x) \\wedge Color(x, Gray))$ sẽ ép mọi vật đều là voi! Do đó $\\forall$ đi với $\\Rightarrow$, $\\exists$ đi với $\\wedge$."
  },
  {
    id: "c2b_002",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trên miền xác định hữu hạn $X = \\{x_1, x_2, \\dots, x_n\\}$, lượng từ phổ quát $\\forall x P(x)$ và lượng từ tồn tại $\\exists x P(x)$ lần lượt đồng nhất với phép toán nào?",
    options: [
      "$\\forall x P(x) \\equiv P(x_1) \\wedge P(x_2) \\wedge \\dots \\wedge P(x_n)$ và $\\exists x P(x) \\equiv P(x_1) \\vee P(x_2) \\vee \\dots \\vee P(x_n)$",
      "$\\forall x P(x) \\equiv P(x_1) \\vee P(x_2) \\vee \\dots \\vee P(x_n)$ và $\\exists x P(x) \\equiv P(x_1) \\wedge P(x_2) \\wedge \\dots \\wedge P(x_n)$",
      "Cả hai đều đồng nhất với phép hội $\\wedge$",
      "Cả hai đều đồng nhất với phép kéo theo $\\Rightarrow$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 6 & 8 (`2_Predicate Logic`): $\\forall x P(x)$ đúng khi mọi phần tử đều đúng (tức phép hội $\\wedge$), còn $\\exists x P(x)$ đúng khi có ít nhất một phần tử đúng (tức phép tuyển $\\vee$)."
  },
  {
    id: "c2b_003",
    chapter: "2b",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong cú pháp của logic vị từ cấp 1, những biểu thức nào sau đây được định nghĩa là **hạng thức (term)**?",
    options: [
      "Các ký hiệu hằng (ví dụ: `An`, `Nam`, `John`) và các ký hiệu biến (`x`, `y`)",
      "Biểu thức dạng $f(t_1, t_2, \\dots, t_n)$ trong đó $f$ là ký hiệu hàm $n$ biến và $t_i$ là các hạng thức",
      "Biểu thức $P(t_1, \\dots, t_n)$ trong đó $P$ là một ký hiệu vị từ",
      "Công thức phức hợp $\\forall x (P(x) \\Rightarrow Q(x))$"
    ],
    correctAnswers: [0, 1],
    explanation: "Slide trang 11–13 (`2_Predicate Logic`): Hạng thức (term) dùng để mô tả *đối tượng*, gồm hằng, biến và hàm áp dụng lên các hạng thức (ví dụ `Father(John)`). Còn $P(t_1,\\dots,t_n)$ là *công thức nguyên tử*, và $\\forall x(P(x)\\Rightarrow Q(x))$ là *công thức phức hợp*."
  },
  {
    id: "c2b_004",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Xét các đẳng thức tương đương lượng từ sau trong logic vị từ. Đẳng thức nào **SAI**?",
    options: [
      "$\\forall x \\exists y\\, Love(x, y) \\equiv \\exists y \\forall x\\, Love(x, y)$",
      "$\\neg(\\forall x\\, G(x)) \\equiv \\exists x\\, (\\neg G(x))$",
      "$\\neg(\\exists x\\, G(x)) \\equiv \\forall x\\, (\\neg G(x))$",
      "$\\forall x\\, (G(x) \\wedge H(x)) \\equiv \\forall x\\, G(x) \\wedge \\forall x\\, H(x)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 21–22 (`2_Predicate Logic`): Không được phép hoán đổi vị trí hai lượng từ khác loại! $\\forall x \\exists y\\, Love(x,y)$ nghĩa là \"Mỗi người đều yêu một ai đó\", còn $\\exists y \\forall x\\, Love(x,y)$ nghĩa là \"Có một người đặc biệt được tất cả mọi người yêu\" — ngữ nghĩa hoàn toàn khác nhau."
  },
  {
    id: "c2b_005",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Đúng hay Sai (slide trang 20–21): Trong một công thức có hai lượng từ **cùng loại** đứng liền nhau như $\\forall x \\forall y\\, Sibling(x, y)$ hoặc $\\exists x \\exists y\\, Friend(x, y)$, ta có thể hoán đổi thứ tự hai lượng từ đó hoặc viết gọn thành $\\forall x, y$ hay $\\exists x, y$?",
    options: [
      "Đúng — hai lượng từ cùng loại ($\\forall\\forall$ hoặc $\\exists\\exists$) có thể hoán đổi và viết gọn, chỉ các lượng từ khác loại ($\\forall\\exists$ vs $\\exists\\forall$) mới bị cấm đổi thứ tự",
      "Sai — mọi lượng từ lồng nhau dù cùng loại hay khác loại đều không bao giờ được đổi thứ tự"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 20–21 (`2_Predicate Logic`): Nhiều lượng từ cùng loại viết gọn thành $\\forall x, y\\, Sibling(x,y)$ và có thể đổi thứ tự tự do. Chỉ khi khác loại ($\\forall x \\exists y$ vs $\\exists y \\forall x$) thì mới thay đổi hoàn toàn ý nghĩa."
  },
  {
    id: "c2b_006",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong các quy tắc suy diễn cho lượng từ, quy tắc **Loại trừ tồn tại (Existential Elimination)** phát biểu như thế nào?",
    options: [
      "Từ $\\exists x\\, \\alpha$ suy ra $\\text{SUBST}(\\{x/k\\}, \\alpha)$ với điều kiện hằng Skolem $k$ là hằng mới chưa từng xuất hiện trong cơ sở tri thức KB",
      "Từ $\\exists x\\, \\alpha$ suy ra $\\text{SUBST}(\\{x/g\\}, \\alpha)$ với $g$ là một hằng bất kỳ đã có sẵn trong KB",
      "Từ $\\forall x\\, \\alpha$ suy ra $\\text{SUBST}(\\{x/k\\}, \\alpha)$ với điều kiện $k$ chưa xuất hiện trong KB",
      "Từ $\\alpha$ suy ra $\\exists x\\, \\text{SUBST}(\\{g/x\\}, \\alpha)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 29–31 (`2_Predicate Logic`): Loại trừ tồn tại thay $x$ bằng một hằng mới chưa xuất hiện trong KB (gọi là hằng Skolem $k$ hoặc $C$). Nếu dùng hằng đã có trong KB sẽ gây suy diễn sai. [[OPT:1]]/[[OPT:2]] nhầm với Loại trừ phổ quát; [[OPT:3]] là Nhập đề tồn tại."
  },
  {
    id: "c2b_007",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Quy tắc **Loại trừ với mọi (Universal Elimination)** trên slide trang 29 cho phép từ câu $\\forall x\\, Like(x, IceCream)$ với phép thế $\\{x/Nam\\}$ suy ra kết quả nào?",
    options: [
      "$Like(Nam, IceCream)$ (có thể thế $x$ bằng bất kỳ hạng thức cụ thể $g$ nào trong miền)",
      "$\\exists x\\, Like(x, IceCream)$",
      "$Like(k, IceCream)$ với điều kiện bắt buộc $k$ chưa từng xuất hiện trong KB",
      "$\\neg Like(Nam, IceCream)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 29: Từ $\\forall x\\, \\alpha$ suy ra $\\text{SUBST}(\\{x/g\\}, \\alpha)$ với mọi đối tượng/hạng thức cụ thể $g$ (không đòi hỏi $g$ phải mới như Loại trừ tồn tại)."
  },
  {
    id: "c2b_008",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Quy tắc **Nhập đề tồn tại (Existential Introduction)** trên slide trang 31 phát biểu như thế nào?",
    options: [
      "Từ một công thức cụ thể $\\alpha$ chứa hằng $g$ (ví dụ $Like(Nam, IceCream)$), ta có thể suy ra $\\exists x\\, \\text{SUBST}(\\{g/x\\}, \\alpha)$ (ví dụ $\\exists x\\, Like(x, IceCream)$)",
      "Từ $\\alpha$ ta suy ra ngay $\\forall x\\, \\text{SUBST}(\\{g/x\\}, \\alpha)$",
      "Từ $\\exists x\\, \\alpha$ ta loại bỏ lượng từ tồn tại bằng hằng Skolem",
      "Từ $\\forall x\\, \\alpha$ ta suy ra $\\alpha$ với mọi biến tự do"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 31 (`2_Predicate Logic`): Nếu đã biết `Like(Nam, IceCream)` đúng cho đối tượng cụ thể `Nam`, thì chắc chắn tồn tại ít nhất một đối tượng $x$ thỏa `Like(x, IceCream)`, tức $\\exists x\\, Like(x, IceCream)$."
  },
  {
    id: "c2b_009",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thủ tục **Hợp nhất (Unification)** $\\text{UNIFY}(p, q) = \\theta$ trong logic vị từ thực hiện nhiệm vụ gì?",
    options: [
      "Tìm phép thế $\\theta$ cho các biến để biến hai biểu thức $p$ và $q$ trở nên giống hệt nhau: $\\text{SUBST}(\\theta, p) = \\text{SUBST}(\\theta, q)$",
      "Chuyển đổi một công thức vị từ sang dạng chuẩn tắc hội CNF",
      "Loại bỏ mọi lượng từ tồn tại bằng hàm Skolem",
      "Kiểm tra xem $p$ và $q$ có mâu thuẫn nhau trong bảng chân lý hay không"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 35 (`2_Predicate Logic`): Hợp nhất là thủ tục xác định phép thế $\\theta$ sao cho $\\text{SUBST}(\\theta, p) = \\text{SUBST}(\\theta, q)$ với độ phức tạp tỷ lệ tuyến tính theo số lượng biến."
  },
  {
    id: "c2b_010",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thế nào là **Hợp tử tổng quát nhất (MGU — Most General Unifier)** trong phép hợp nhất?",
    options: [
      "Là hợp tử sử dụng ít phép thế (ít ràng buộc) cho các biến nhất có thể để làm hai biểu thức giống nhau",
      "Là hợp tử thay thế mọi biến thành cùng một hằng số cụ thể đã có trong KB",
      "Là hợp tử có số lượng phép thế nhiều nhất",
      "Là hợp tử chỉ áp dụng cho câu không chứa biến"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 35–36: Khi hợp nhất `Know(Nam, x)` và `Know(y, z)`, $\\{y/\\text{Nam}, x/z\\}$ là MGU vì giữ $x, z$ tổng quát nhất, trong khi $\\{y/\\text{Nam}, x/\\text{Nam}, z/\\text{Nam}\\}$ quá cụ thể hóa."
  },
  {
    id: "c2b_011",
    chapter: "2b",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "So sánh hai chiến lược **Suy diễn tiến (Forward Chaining)** và **Suy diễn lùi (Backward Chaining)** dựa trên Modus Ponens tổng quát (GMP), những phát biểu nào sau đây ĐÚNG?",
    options: [
      "Suy diễn tiến bắt đầu từ các sự kiện/quy tắc đã có trong KB, thêm dần các câu mới suy diễn được khi có câu mới vào KB; quá trình không hướng tới câu truy vấn cụ thể",
      "Suy diễn lùi bắt đầu từ câu truy vấn (mục tiêu) $q$, tìm các quy tắc có vế phải hợp nhất được với $q$ rồi quay về chứng minh các phần tử vế trái",
      "Suy diễn tiến chỉ sinh ra các câu thực sự là hệ quả logic của KB",
      "Suy diễn lùi bắt buộc phải sinh ra toàn bộ mọi hệ quả có thể của KB trước khi kiểm tra mục tiêu"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 38–45: Suy diễn tiến mang tính hướng dữ liệu (data-driven) và chỉ sinh hệ quả đúng của KB. Suy diễn lùi mang tính hướng mục tiêu (goal-driven), đi ngược từ câu truy vấn về các sự kiện gốc nên tránh sinh các sự kiện dư thừa ([[OPT:3]] sai)."
  },
  {
    id: "c2b_012",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Nguyên lý cốt lõi của phương pháp **suy diễn sử dụng phép giải và phản chứng (Resolution Refutation)** để chứng minh $KB \\vdash Q$ là gì?",
    options: [
      "Thêm phủ định của câu truy vấn ($\\neg Q$) vào $KB$ (đã chuyển về dạng chuẩn tắc hội/clause), rồi áp dụng liên tiếp phép giải cho đến khi thu được câu rỗng / mâu thuẫn (`False`)",
      "Thêm trực tiếp $Q$ vào $KB$ rồi chứng minh mọi câu trong $KB$ đều đúng",
      "Chuyển toàn bộ $KB$ về dạng chuẩn tắc tuyển DNF và lập bảng chân lý",
      "Xóa các câu chứa $\\forall$ khỏi $KB$ rồi kiểm tra xem $Q$ có xuất hiện sẵn trong $KB$ không"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 51–52 (`2_Predicate Logic`): $(KB \\vdash Q) \\Leftrightarrow (KB \\wedge \\neg Q \\vdash \\text{False})$. Ta đưa $KB$ và $\\neg Q$ về các câu tuyển (clause form), rồi lặp lại việc chọn hai câu có hai literal đối ngẫu hợp nhất được để áp dụng phép giải tới khi gặp `False`."
  },
  {
    id: "c2b_013",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Trong quy trình 9 bước chuẩn hóa công thức logic vị từ về dạng chuẩn tắc hội (CNF / Clause Form), khi gặp lượng từ tồn tại $\\exists$ nằm trong phạm vi tác dụng của một lượng từ phổ quát $\\forall$ (ví dụ $\\forall x \\exists y\\, P(x, y)$), bước **Skolemization** xử lý như thế nào?",
    options: [
      "Thay biến $y$ bằng một **hàm Skolem** phụ thuộc vào biến của $\\forall$ bao ngoài, ví dụ $\\forall x\\, P(x, f(x))$ (với $f$ chưa xuất hiện trong KB)",
      "Thay biến $y$ bằng một **hằng Skolem** cố định $C$, ví dụ $\\forall x\\, P(x, C)$",
      "Xóa trực tiếp $\\exists y$ và giữ nguyên $y$ là biến tự do",
      "Đổi $\\exists y$ thành $\\forall y$ rồi loại bỏ ở bước tiếp theo"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 57 (`2_Predicate Logic`): Nếu $\\exists$ đứng độc lập (không nằm trong $\\forall$) thì thay bằng hằng Skolem $C$; nếu $\\exists$ nằm trong $\\forall x$ thì giá trị tồn tại $y$ phụ thuộc vào từng $x$, nên phải thay bằng hàm Skolem $f(x)$."
  },
  {
    id: "c2b_014",
    chapter: "2b",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Trong quy trình 9 bước đưa công thức logic vị từ về dạng tập các câu tuyển (Clause Form), lý do của **Bước 4** (chuẩn hóa tên biến trước Skolemization) và **Bước 9** (chuẩn hóa tên biến giữa các clause sau khi tách phép hội) là gì?",
    options: [
      "Bước 4 đảm bảo mỗi lượng tử sở hữu một biến riêng, tránh xung đột tên biến khi đưa lượng từ $\\forall$ ra ngoài ở Bước 6",
      "Bước 9 đảm bảo các clause độc lập không dùng chung tên biến, vì phạm vi của biến $\\forall$ chỉ giới hạn trong từng clause và tránh nhầm lẫn khi hợp nhất ở phép giải",
      "Bước 4 và Bước 9 giúp biến đổi mọi biến thành hằng số cụ thể",
      "Nếu không chuẩn hóa tên biến ở Bước 9, phép giải có thể bị kẹt do cùng một tên biến $x$ đại diện cho hai phạm vi độc lập"
    ],
    correctAnswers: [0, 1, 3],
    explanation: "Slide trang 57–59: Bước 4 chuẩn hóa để mỗi lượng tử có biến riêng. Bước 9 chuẩn hóa sau khi tách các câu tuyển để mỗi clause có biến riêng vì $\\forall x(A(x)\\wedge B(x)) \\equiv \\forall x A(x) \\wedge \\forall y B(y)$. [[OPT:2]] sai vì biến phổ quát vẫn là biến."
  },
  {
    id: "c2b_015",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Điều kiện để áp dụng **Phép giải cho logic vị từ** giữa hai câu tuyển $P_1 \\vee \\dots \\vee P_n$ và $Q_1 \\vee \\dots \\vee Q_m$ là gì?",
    options: [
      "Tồn tại một literal $P_j$ ở câu thứ nhất và một literal $Q_k$ có dấu phủ định ngược lại ở câu thứ hai sao cho phần vị từ của chúng hợp nhất được bởi hợp tử $\\theta$",
      "Hai câu tuyển phải có đúng cùng một số lượng literal và không chứa bất kỳ biến nào",
      "Tất cả các literal trong cả hai câu đều phải hợp nhất được với nhau đồng thời",
      "Chỉ cần tồn tại cùng một tên vị từ trong hai câu, không cần quan tâm tới dấu phủ định"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 50 (`2_Predicate Logic`): Nếu $P_j$ và $\\neg Q_k$ hợp nhất được bởi $\\theta$ (tức một literal dương và một literal âm có phần nguyên tử hợp nhất được), kết quả phép giải là $\\text{SUBST}(\\theta, P_1\\vee\\dots\\vee P_{j-1}\\vee P_{j+1}\\vee\\dots\\vee P_n \\vee Q_1\\vee\\dots\\vee Q_{k-1}\\vee Q_{k+1}\\vee\\dots\\vee Q_m)$."
  },
  {
    id: "c2b_016",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi chứng minh bằng phản chứng một câu truy vấn tồn tại có dạng $\\exists x\\, (A(x) \\wedge \\neg B(x))$ (như các bài trong đề thi D23: \"Có một số người thông minh không đi học\" hay \"Có một số thiết bị bền không phải AI\"), bước phủ định câu truy vấn $\\neg Q$ sẽ cho ra biểu thức nào?",
    options: [
      "$\\forall x\\, (\\neg A(x) \\vee B(x))$ (tương đương câu tuyển $\\neg A(x) \\vee B(x)$)",
      "$\\exists x\\, (\\neg A(x) \\vee B(x))$",
      "$\\forall x\\, (A(x) \\wedge B(x))$",
      "$\\exists x\\, (\\neg A(x) \\wedge B(x))$"
    ],
    correctAnswers: [0],
    explanation: "Phủ định của $\\exists x\\,(A(x) \\wedge \\neg B(x))$ là $\\neg\\exists x\\,(A(x)\\wedge\\neg B(x)) \\equiv \\forall x\\,\\neg(A(x)\\wedge\\neg B(x)) \\equiv \\forall x\\,(\\neg A(x) \\vee B(x))$. Khi bỏ $\\forall$, câu tuyển đưa vào KB là $\\neg A(x) \\vee B(x)$."
  },
  {
    id: "c2b_017",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "exam",
    question: "Xét tình huống ngược lại: giả sử câu truy vấn cần chứng minh là $\\exists x\\,(A(x) \\wedge B(x) \\wedge C(x))$ (như Đề 3 D23: \"Có ít nhất một người tốt nghiệp y khoa, biết sơ cứu và biết tiếng Pháp\"). Phủ định của câu truy vấn và dạng clause tương ứng là gì?",
    options: [
      "$\\forall x\\,(\\neg A(x) \\vee \\neg B(x) \\vee \\neg C(x))$, dạng clause: $\\neg A(x) \\vee \\neg B(x) \\vee \\neg C(x)$",
      "Ba clause tách rời: $\\neg A(x)$, $\\neg B(x)$, $\\neg C(x)$",
      "$\\exists x\\,(\\neg A(x) \\vee \\neg B(x) \\vee \\neg C(x))$, dùng hằng Skolem $k$",
      "$\\forall x\\,(A(x) \\vee B(x) \\vee C(x))$"
    ],
    correctAnswers: [0],
    explanation: "Theo luật phủ định lượng từ và De Morgan: $\\neg \\exists x\\,(A(x)\\wedge B(x)\\wedge C(x)) \\equiv \\forall x\\,(\\neg A(x) \\vee \\neg B(x) \\vee \\neg C(x))$. Đây là một câu tuyển duy nhất gồm 3 literal nối bằng phép $\\vee$, KHÔNG được tách thành 3 clause riêng và không dùng hằng Skolem."
  },
  {
    id: "c2b_018",
    chapter: "2b",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong logic vị từ cấp 1, những khẳng định nào sau đây về **vị từ 0 biến**, **công thức nguyên tử** và **công thức cụ thể** là ĐÚNG?",
    options: [
      "Vị từ 0 biến (không chứa biến) chính là các ký hiệu mệnh đề",
      "Một hạng thức không chứa biến được gọi là hạng thức cụ thể (ground term)",
      "Một công thức không chứa biến được gọi là công thức cụ thể (ground formula)",
      "Mỗi hàm $f$ trong logic vị từ có thể nhận nhiều giá trị đầu ra khác nhau cho cùng một đầu vào"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 9–14 (`2_Predicate Logic`): Hàm là trường hợp riêng của quan hệ mà với mỗi đầu vào ta có một giá trị duy nhất (nên [[OPT:3]] sai). Vị từ 0 biến là ký hiệu mệnh đề; hạng thức/công thức không chứa biến lần lượt là hạng thức cụ thể và công thức cụ thể."
  },
  {
    id: "c2b_019",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong bước chuyển câu $\\forall x\\, (H(x) \\Rightarrow N(x))$ về dạng câu tuyển (Clause Form), kết quả đúng là gì?",
    options: [
      "$\\neg H(x) \\vee N(x)$",
      "$H(x) \\vee \\neg N(x)$",
      "$\\neg H(x) \\wedge N(x)$",
      "$H(x) \\wedge N(x)$"
    ],
    correctAnswers: [0],
    explanation: "Bước 1 khử kéo theo: $\\forall x\\,(\\neg H(x) \\vee N(x))$. Bước bỏ lượng từ $\\forall$: thu được clause $\\neg H(x) \\vee N(x)$."
  },
  {
    id: "c2b_020",
    chapter: "2b",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Cho cơ sở tri thức chứa câu $\\exists x\\,(M(x) \\wedge B(x))$ (ví dụ: \"Một số máy tính bỏ túi rất bền\"). Khi chuyển về dạng chuẩn tắc hội CNF / Clause Form (với hằng Skolem là $k$), ta thu được các clause nào?",
    options: [
      "Hai clause riêng biệt: $M(k)$ và $B(k)$",
      "Một clause duy nhất: $M(k) \\vee B(k)$",
      "Một clause chứa biến: $M(x) \\wedge B(x)$",
      "Hai clause với phủ định: $\\neg M(k)$ và $\\neg B(k)$"
    ],
    correctAnswers: [0],
    explanation: "Sau khi Skolemization $\\exists x\\,(M(x)\\wedge B(x))$ thành $M(k) \\wedge B(k)$ (với $k$ là hằng Skolem mới), ở Bước 8 loại bỏ phép $\\wedge$ ta tách thành 2 clause riêng biệt: (1) $M(k)$ và (2) $B(k)$."
  },
  {
    id: "c2b_021",
    chapter: "2b",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Những câu nào sau đây thể hiện ĐÚNG phép biến đổi phân phối dùng ở Bước 7 khi đưa công thức về CNF?",
    options: [
      "$(P \\wedge Q) \\vee R \\equiv (P \\vee R) \\wedge (Q \\vee R)$",
      "$(P \\wedge Q) \\vee (R \\wedge S) \\equiv (P \\vee R) \\wedge (P \\vee S) \\wedge (Q \\vee R) \\wedge (Q \\vee S)$",
      "$(P \\vee Q) \\wedge R \\equiv (P \\wedge R) \\vee (Q \\wedge R)$ (đây là dạng DNF, không phải bước chuẩn hóa về CNF)",
      "$(P \\vee Q) \\vee R \\equiv P \\vee Q \\vee R$"
    ],
    correctAnswers: [0, 1, 3],
    explanation: "Slide trang 58: Ở Bước 7 đưa về CNF, ta cần sắp xếp phép $\\wedge$ ra ngoài, phép $\\vee$ vào trong: $(P\\wedge Q)\\vee R \\equiv (P\\vee R)\\wedge (Q\\vee R)$ và kết hợp $(P\\vee Q)\\vee R \\equiv P\\vee Q\\vee R$. Phương án [[OPT:2]] phân phối $\\wedge$ qua $\\vee$ là chuyển sang DNF, ngược mục tiêu CNF."
  },
  {
    id: "c2b_022",
    chapter: "2b",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "exam",
    question: "Khi làm bài tập chứng minh tự luận dùng phép giải và phản chứng với logic vị từ, những sai lầm kinh điển nào sau đây có thể làm mất điểm hoặc chứng minh sai?",
    options: [
      "Quên lấy phủ định câu truy vấn $\\neg Q$ trước khi đưa vào $KB$ để tìm mâu thuẫn",
      "Dùng cùng một hằng Skolem $k$ cho hai câu $\\exists x$ độc lập nhau trong $KB$",
      "Thực hiện phép giải trên hai literal CÙNG dấu (ví dụ $P(a)$ và $P(x)$) hoặc hai hằng khác nhau mà không hợp nhất được",
      "Chuẩn hóa tên biến sao cho mỗi clause có tên biến riêng biệt"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Các lỗi hay gặp: ([[OPT:0]]) quên phủ định câu truy vấn nên không tạo được phản chứng; ([[OPT:1]]) dùng trùng hằng Skolem cho hai tồn tại khác nhau sẽ ép chúng là cùng một đối tượng; ([[OPT:2]]) phép giải chỉ triệt tiêu một cặp literal đối ngẫu ($L$ và $\\neg L'$) hợp nhất được. Còn ([[OPT:3]]) là thao tác ĐÚNG và cần thiết (Bước 9)."
  },
  // --- EXERCISE QUESTIONS (23: c2b_023 .. c2b_045) ---
  {
    id: "c2b_023",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho tập xác định $X = \\{x \\in \\mathbb{Z}^+, x \\le 4\\} = \\{1, 2, 3, 4\\}$ và vị từ $P(x) = \"x^2 < 10\"$. Kết quả chân lý của $\\forall x P(x)$ và $\\exists x P(x)$ lần lượt là gì?",
    options: [
      "$\\forall x P(x)$ là Sai (vì $P(4)$ sai), $\\exists x P(x)$ là Đúng (vì $P(1), P(2), P(3)$ đúng)",
      "Cả $\\forall x P(x)$ và $\\exists x P(x)$ đều Đúng",
      "Cả $\\forall x P(x)$ và $\\exists x P(x)$ đều Sai",
      "$\\forall x P(x)$ là Đúng, $\\exists x P(x)$ là Sai"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 7 (`2_Predicate Logic`): $P(1): 1<10 (T)$, $P(2): 4<10 (T)$, $P(3): 9<10 (T)$, $P(4): 16<10 (F)$. Vì $P(4)$ sai nên $\\forall x P(x)$ Sai; có $P(1)$ đúng nên $\\exists x P(x)$ Đúng."
  },
  {
    id: "c2b_024",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Dịch câu: \"Mọi cây nấm đỏ đều có độc\" sang logic vị từ (dùng `Mushroom(x)`, `Red(x)`, `Poisonous(x)` như slide trang 23–24):",
    options: [
      "$\\forall x\\, (Mushroom(x) \\wedge Red(x) \\Rightarrow Poisonous(x))$",
      "$\\forall x\\, (Mushroom(x) \\wedge Red(x) \\wedge Poisonous(x))$",
      "$\\exists x\\, (Mushroom(x) \\wedge Red(x) \\Rightarrow Poisonous(x))$",
      "$\\forall x\\, (Poisonous(x) \\Rightarrow Mushroom(x) \\wedge Red(x))$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 24: câu 4 là $\\forall x\\,(Mushroom(x) \\wedge Red(x) \\Rightarrow Poisonous(x))$. [[OPT:1]] sai vì khẳng định mọi vật trên đời đều là nấm đỏ có độc; [[OPT:2]] dùng sai lượng từ $\\exists$; [[OPT:3]] đảo ngược chiều kéo theo."
  },
  {
    id: "c2b_025",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề mẫu D23 (Đề 1): Cho các mệnh đề:\n- $\\forall x\\,(H(x) \\Rightarrow N(x))$ (Hệ thống AI hiện đại đều tốn nhiều năng lượng)\n- $\\forall x\\,(M(x) \\Rightarrow \\neg N(x))$ (Máy tính bỏ túi không tốn nhiều năng lượng)\n- $\\exists x\\,(M(x) \\wedge B(x))$ (Một số máy tính bỏ túi rất bền)\nDạng CNF (tập câu tuyển với hằng Skolem $a$) của cơ sở tri thức trên là gì?",
    options: [
      "(1) $\\neg H(x) \\vee N(x)$; (2) $\\neg M(y) \\vee \\neg N(y)$; (3) $M(a)$; (4) $B(a)$",
      "(1) $\\neg H(x) \\vee N(x)$; (2) $\\neg M(y) \\vee \\neg N(y)$; (3) $M(a) \\vee B(a)$",
      "(1) $H(x) \\vee \\neg N(x)$; (2) $M(y) \\vee N(y)$; (3) $M(x) \\wedge B(x)$",
      "(1) $\\neg H(x) \\vee N(x)$; (2) $\\neg M(y) \\vee N(y)$; (3) $M(a)$; (4) $B(a)$"
    ],
    correctAnswers: [0],
    explanation: "Khử kéo theo và bỏ $\\forall$: (1) $\\neg H(x) \\vee N(x)$, (2) $\\neg M(y) \\vee \\neg N(y)$. Skolem hóa $\\exists x\\,(M(x)\\wedge B(x))$ được $M(a)\\wedge B(a)$ rồi tách thành 2 clause (3) $M(a)$ và (4) $B(a)$."
  },
  {
    id: "c2b_026",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề thi D23 (Đề 5): Sử dụng các vị từ $KL(x)$ (kim loại), $DD(x)$ (dẫn điện), $NH(x)$ (nhựa), $NE(x)$ (rất nhẹ). Mệnh đề \"Vật bằng nhựa không dẫn điện\" và \"Một số vật bằng nhựa rất nhẹ\" viết đúng bằng logic vị từ là gì?",
    options: [
      "$\\forall x\\,(NH(x) \\Rightarrow \\neg DD(x))$ và $\\exists x\\,(NH(x) \\wedge NE(x))$",
      "$\\forall x\\,(NH(x) \\wedge \\neg DD(x))$ và $\\exists x\\,(NH(x) \\Rightarrow NE(x))$",
      "$\\exists x\\,(NH(x) \\Rightarrow \\neg DD(x))$ và $\\forall x\\,(NH(x) \\wedge NE(x))$",
      "$\\forall x\\,(\\neg NH(x) \\Rightarrow DD(x))$ và $\\exists x\\,(NH(x) \\wedge NE(x))$"
    ],
    correctAnswers: [0],
    explanation: "\"Vật bằng nhựa không dẫn điện\" mang nghĩa phổ quát $\\implies \\forall x\\,(NH(x)\\Rightarrow \\neg DD(x))$. \"Một số vật bằng nhựa rất nhẹ\" mang nghĩa tồn tại $\\implies \\exists x\\,(NH(x)\\wedge NE(x))$."
  },
  {
    id: "c2b_027",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề thi D23 (Đề 6): Cho KB: (1) $\\forall x\\,(TH(x)\\Rightarrow CB(x))$; (2) $\\forall x\\,(CB(x)\\wedge BD(x)\\Rightarrow AT(x))$; (3) $TH(R2)$; (4) $BD(R2)$. Để chứng minh $AT(R2)$ bằng phép giải và phản chứng, tập clause đầy đủ (gồm KB và phủ định truy vấn) là tập nào?",
    options: [
      "$\\{\\neg TH(x)\\vee CB(x),\\; \\neg CB(y)\\vee\\neg BD(y)\\vee AT(y),\\; TH(R2),\\; BD(R2),\\; \\neg AT(R2)\\}$",
      "$\\{\\neg TH(x)\\vee CB(x),\\; \\neg CB(y)\\vee\\neg BD(y)\\vee AT(y),\\; TH(R2),\\; BD(R2),\\; AT(R2)\\}$",
      "$\\{TH(x)\\vee \\neg CB(x),\\; CB(y)\\wedge BD(y)\\vee AT(y),\\; TH(R2),\\; BD(R2),\\; \\neg AT(R2)\\}$",
      "$\\{\\neg TH(x)\\vee CB(x),\\; \\neg CB(y)\\wedge\\neg BD(y)\\vee AT(y),\\; TH(R2),\\; BD(R2),\\; \\neg AT(R2)\\}$"
    ],
    correctAnswers: [0],
    explanation: "Câu (1) cho $\\neg TH(x)\\vee CB(x)$; câu (2) dùng De Morgan cho $\\neg CB(y)\\vee \\neg BD(y)\\vee AT(y)$; câu (3) $TH(R2)$; câu (4) $BD(R2)$; phủ định truy vấn là $\\neg AT(R2)$."
  },
  {
    id: "c2b_028",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho cơ sở tri thức KB (Ví dụ slide trang 32–34): (1) $Buffalo(Bob)$; (2) $Pig(Pat)$; (3) $\\forall x, y\\, (Buffalo(x) \\wedge Pig(y) \\Rightarrow Bigger(x, y))$. Trình tự các quy tắc suy diễn chuẩn để chứng minh $Bigger(Bob, Pat)$ là gì?",
    options: [
      "Nhập đề và (1, 2) $\\to Buffalo(Bob)\\wedge Pig(Pat)$ (4); Loại trừ với mọi (3) với $\\{x/Bob, y/Pat\\}$ $\\to Buffalo(Bob)\\wedge Pig(Pat) \\Rightarrow Bigger(Bob, Pat)$ (5); Modus Ponens (4, 5) $\\to Bigger(Bob, Pat)$",
      "Loại trừ tồn tại (3) $\\to Buffalo(k)\\wedge Pig(k)$",
      "Modus Tollens (1, 3) $\\to \\neg Pig(Pat)$",
      "Nhập đề tồn tại (1) $\\to \\exists x\\, Bigger(x, Pat)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 34 (`2_Predicate Logic`): Kết hợp (1) và (2) bằng Luật nhập đề và để thu được $Buffalo(Bob)\\wedge Pig(Pat)$ (4); áp dụng Luật loại trừ với mọi lên (3) với phép thế $\\{x/Bob, y/Pat\\}$ (5); cuối cùng dùng Modus Ponens trên (4) và (5) để rút ra $Bigger(Bob, Pat)$."
  },
  {
    id: "c2b_029",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/c2b_backward_chaining.png",
    question: "Quan sát cây **Suy diễn lùi (Backward Chaining)** trên hình (slide trang 46–48) với KB gồm:\n(1) $\\forall x\\, (Cat(x) \\Rightarrow Like(x, Fish))$;\n(2) $\\forall x, y\\, (Cat(x) \\wedge Like(x, y) \\Rightarrow Eat(x, y))$;\n(3) $Cat(Tom)$.\nĐể chứng minh mục tiêu gốc `Eat(Tom, Fish)`, bước đầu tiên hợp nhất mục tiêu với vế phải của quy tắc nào và sinh ra các mục tiêu con nào?",
    options: [
      "Hợp nhất `Eat(Tom, Fish)` với vế phải của (2) theo phép thế $\\{x/Tom, y/Fish\\}$, sinh ra 2 mục tiêu con cần chứng minh là `Cat(Tom)` và `Like(Tom, Fish)`",
      "Hợp nhất `Eat(Tom, Fish)` với vế phải của (1) theo phép thế $\\{x/Fish\\}$",
      "Hợp nhất `Eat(Tom, Fish)` trực tiếp với sự kiện (3) `Cat(Tom)`",
      "Sinh ra mục tiêu con `Like(Fish, Tom)` với phép thế $\\{x/Fish, y/Tom\\}$"
    ],
    correctAnswers: [0],
    explanation: "Theo hình minh họa (slide trang 48): Suy diễn lùi xuất phát từ `Eat(Tom, Fish)`, hợp nhất với vế phải của quy tắc (2) qua phép thế `{x/Tom, y/Fish}`, từ đó quy về chứng minh 2 nhánh con `Cat(Tom)` (khớp trực tiếp với (3) qua `{}`) và `Like(Tom, Fish)` (khớp vế phải (1) qua `{x/Tom}` rồi quy về `Cat(Tom)`)."
  },
  {
    id: "c2b_030",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Xét các cặp biểu thức cần hợp nhất (Unification) như trong slide trang 36 (`2_Predicate Logic`). Những kết quả hợp tử tổng quát nhất (MGU) nào sau đây là ĐÚNG?",
    options: [
      "$\\text{UNIFY}(Know(\\text{Nam}, x),\\; Know(\\text{Nam}, \\text{Bắc})) = \\{x / \\text{Bắc}\\}$",
      "$\\text{UNIFY}(Know(\\text{Nam}, x),\\; Know(y, MotherOf(y))) = \\{y / \\text{Nam},\\; x / MotherOf(\\text{Nam})\\}$",
      "$\\text{UNIFY}(Know(\\text{Nam}, x),\\; Know(y, z)) = \\{y / \\text{Nam},\\; x / z\\}$",
      "$\\text{UNIFY}(Know(\\text{Nam}, x),\\; Know(\\text{An}, y)) = \\{x / y\\}$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 36: ([[OPT:0]]) thế $x$ bằng hằng `Bắc`; ([[OPT:1]]) thế $y$ bằng `Nam` nên `MotherOf(y)` thành `MotherOf(Nam)`, từ đó $x$ thế bằng `MotherOf(Nam)`; ([[OPT:2]]) MGU là $\\{y/\\text{Nam}, x/z\\}$. Phương án [[OPT:3]] không thể hợp nhất vì hai hằng `Nam` và `An` khác nhau."
  },
  {
    id: "c2b_031",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Cho cơ sở tri thức KB (slide trang 39–41): (1) $\\forall x\\, (Meo(x) \\Rightarrow Thich(x, ca))$; (2) $\\forall x, y\\, (Meo(x) \\wedge Thich(x, y) \\Rightarrow An(x, y))$; (3) $Meo(Tom)$. Khi chạy **Suy diễn tiến (Forward Chaining)**, thứ tự các sự kiện mới được thêm vào KB là gì?",
    options: [
      "Bước 1 dùng GMP(1, 3) với $\\{x/Tom\\}$ thêm (4) $Thich(Tom, ca)$; Bước 2 dùng GMP(2, 3, 4) với $\\{x/Tom, y/ca\\}$ thêm (5) $An(Tom, ca)$",
      "Bước 1 suy ra ngay $An(Tom, ca)$ từ (2) và (3) không cần qua $Thich(Tom, ca)$",
      "Bước 1 phủ định $An(Tom, ca)$ rồi hợp nhất với (2)",
      "Không suy diễn được vì thiếu sự kiện $Ca(ca)$"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 41: Câu (3) $Meo(Tom)$ hợp nhất với vế trái (1) cho $Thich(Tom, ca)$ (4). Tiếp theo (3) và (4) hợp nhất đủ hai thành phần vế trái của (2) với $\\{x/Tom, y/ca\\}$ cho $An(Tom, ca)$ (5)."
  },
  {
    id: "c2b_032",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Cho cơ sở tri thức KB (Bài tập 2, slide trang 44): (1) $\\forall y, z\\, (Pig(y) \\wedge Snail(z) \\Rightarrow Faster(y, z))$; (2) $\\forall z\\, (Small(z) \\wedge Crawl(z) \\Rightarrow Snail(z))$; (3) $Pig(Pat)$; (4) $Small(Steve)$; (5) $Crawl(Steve)$. Để chứng minh $Faster(Pat, Steve)$ bằng **suy diễn tiến**, bước trung gian bắt buộc đầu tiên phải suy ra là gì?",
    options: [
      "Dùng GMP với (2), (4), (5) theo phép thế $\\{z/Steve\\}$ để thêm $Snail(Steve)$ vào KB",
      "Dùng GMP với (1), (3) để suy ra ngay $Faster(Pat, Steve)$",
      "Dùng Modus Tollens với (1) và (4) để suy ra $\\neg Snail(Steve)$",
      "Đưa $\\neg Faster(Pat, Steve)$ vào KB"
    ],
    correctAnswers: [0],
    explanation: "Để kích hoạt quy tắc (1), cần có cả `Pig(y)` và `Snail(z)`. Ta đã có `Pig(Pat)` (3), còn `Snail(Steve)` phải suy ra từ (2) kết hợp với (4) `Small(Steve)` và (5) `Crawl(Steve)` qua phép thế `{z/Steve}`."
  },
  {
    id: "c2b_033",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề thi D23 (Đề 8): Cho KB gồm các mệnh đề: $PH(x)$ ($x$ là phi hành gia), $KH(x)$ ($x$ là nhà khoa học), $TV(x)$ ($x$ yêu thích thiên văn học), $LT(x)$ ($x$ biết lập trình).\n- Mọi phi hành gia đều là nhà khoa học; John là một phi hành gia; Mọi phi hành gia đều yêu thích thiên văn học; John biết lập trình.\nNhững biểu thức logic vị từ nào sau đây ĐÚNG với đề bài và câu truy vấn \"Có ít nhất một nhà khoa học yêu thích thiên văn học và biết lập trình\"?",
    options: [
      "$\\forall x\\,(PH(x) \\Rightarrow KH(x))$ và $\\forall x\\,(PH(x) \\Rightarrow TV(x))$",
      "$PH(John) \\wedge LT(John)$",
      "Câu truy vấn: $\\exists x\\,(KH(x) \\wedge TV(x) \\wedge LT(x))$",
      "Câu truy vấn: $\\forall x\\,(KH(x) \\Rightarrow TV(x) \\wedge LT(x))$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Mọi phi hành gia đều là nhà khoa học / yêu thiên văn học dùng $\\forall x\\,(PH(x)\\Rightarrow \\dots)$. John là phi hành gia và biết lập trình: $PH(John), LT(John)$. Câu truy vấn \"Có ít nhất một nhà khoa học...\" dùng $\\exists x\\,(KH(x)\\wedge TV(x)\\wedge LT(x))$."
  },
  {
    id: "c2b_034",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Tiếp tục Câu 2c — Đề mẫu D23 (Đề 1): Sau khi có các clause (1) $\\neg H(x)\\vee N(x)$, (2) $\\neg M(y)\\vee \\neg N(y)$, (3) $M(a)$, (4) $B(a)$, ta thêm phủ định truy vấn (5) $\\neg B(z)\\vee H(z)$ (từ $\\neg\\exists z(B(z)\\wedge\\neg H(z))$). Những bước phép giải nào sau đây nằm trong chứng minh phản chứng hợp lệ?",
    options: [
      "Giải (4) $B(a)$ và (5) $\\neg B(z)\\vee H(z)$ với phép thế $\\{z/a\\}$ thu được (6) $H(a)$",
      "Giải (6) $H(a)$ và (1) $\\neg H(x)\\vee N(x)$ với $\\{x/a\\}$ thu được (7) $N(a)$",
      "Giải (3) $M(a)$ và (2) $\\neg M(y)\\vee \\neg N(y)$ với $\\{y/a\\}$ thu được (8) $\\neg N(a)$; rồi giải (7) và (8) thu được $\\text{False}$",
      "Giải trực tiếp (1) và (3) thu được $N(a)$ mà không cần qua $H(a)$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Theo chuỗi phép giải chuẩn: (4) + (5) $\\{z/a\\} \\to H(a)$ (6); (6) + (1) $\\{x/a\\} \\to N(a)$ (7); (3) + (2) $\\{y/a\\} \\to \\neg N(a)$ (8); (7) + (8) $\\to \\text{False}$. [[OPT:3]] sai vì (1) chứa $\\neg H(x)$ còn (3) là $M(a)$."
  },
  {
    id: "c2b_035",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề mẫu D23 (Đề 2): Cho các mệnh đề:\n- $\\forall x\\,(B(x) \\Rightarrow C(x))$ (Chia hết cho 4 đều là số chẵn)\n- $\\forall x\\,(L(x) \\Rightarrow \\neg C(x))$ (Số lẻ không phải số chẵn)\n- $\\exists x\\,(L(x) \\wedge N(x))$ (Một số số lẻ là số nguyên tố)\nTruy vấn: \"Có một số số nguyên tố không chia hết cho 4\". Những khẳng định nào sau đây ĐÚNG?",
    options: [
      "Câu truy vấn viết dưới dạng logic vị từ là $\\exists x\\,(N(x) \\wedge \\neg B(x))$",
      "Phủ định câu truy vấn chuyển về dạng clause là $\\neg N(z) \\vee B(z)$",
      "Từ $L(k), N(k)$ (Skolem của mệnh đề 3) kết hợp $\\neg L(y)\\vee\\neg C(y)$ và $\\neg B(x)\\vee C(x)$ có thể giải ra $\\neg B(k)$",
      "Phủ định câu truy vấn là $\\exists x\\,(\\neg N(x) \\vee B(x))$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Truy vấn: $\\exists x\\,(N(x)\\wedge\\neg B(x))$. Phủ định: $\\forall z\\,(\\neg N(z)\\vee B(z))$, clause là $\\neg N(z)\\vee B(z)$ ([[OPT:3]] sai vì giữ $\\exists$). Từ $L(k)$ giải ra $\\neg C(k)$ rồi ra $\\neg B(k)$; từ $N(k)$ giải với $\\neg N(z)\\vee B(z)$ ra $B(k)$; cuối cùng $\\text{False}$."
  },
  {
    id: "c2b_036",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề thi D23 (Đề 1): Cho miền xác định là tập người và các vị từ: $AI(x)$ ($x$ học môn AI), $LT(x)$ ($x$ biết lập trình), $TE(x)$ ($x$ là trẻ em), $GT(x)$ ($x$ giỏi toán).\nMệnh đề: (1) Mọi người học môn AI đều biết lập trình; (2) Mọi trẻ em đều không biết lập trình; (3) Có một số trẻ em rất giỏi toán.\nPhủ định của câu truy vấn \"Có một số người giỏi toán nhưng không học AI\" khi đưa về dạng clause là gì?",
    options: [
      "$\\neg GT(x) \\vee AI(x)$",
      "$GT(x) \\wedge \\neg AI(x)$",
      "$\\neg GT(x) \\vee \\neg AI(x)$",
      "$GT(x) \\vee \\neg AI(x)$"
    ],
    correctAnswers: [0],
    explanation: "Câu truy vấn $Q$: $\\exists x\\,(GT(x) \\wedge \\neg AI(x))$. Phủ định $\\neg Q$: $\\neg\\exists x\\,(GT(x)\\wedge\\neg AI(x)) \\equiv \\forall x\\,(\\neg GT(x) \\vee AI(x))$. Bỏ $\\forall$ thu được clause $\\neg GT(x) \\vee AI(x)$."
  },
  {
    id: "c2b_037",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề thi D23 (Đề 3): Cho KB:\n(1) $\\neg BS(x) \\vee YK(x)$ (Mọi bác sĩ đều tốt nghiệp y khoa);\n(2) $BS(An)$;\n(3) $\\neg BS(y) \\vee SC(y)$ (Mọi bác sĩ đều biết sơ cứu);\n(4) $TP(An)$ (An biết tiếng Pháp).\nTruy vấn $Q$: $\\exists z\\,(YK(z) \\wedge SC(z) \\wedge TP(z))$. Khi chứng minh bằng phép giải và phản chứng, những bước nào sau đây hợp lệ?",
    options: [
      "Thêm phủ định truy vấn (5) $\\neg YK(z) \\vee \\neg SC(z) \\vee \\neg TP(z)$",
      "Giải (1) và (2) với $\\{x/An\\}$ được (6) $YK(An)$; giải (3) và (2) với $\\{y/An\\}$ được (7) $SC(An)$",
      "Giải lần lượt (5) với (6), (7) và (4) với phép thế $\\{z/An\\}$ thu được $\\text{False}$",
      "Giải trực tiếp (1) và (3) để loại bỏ $BS(x)$ thu được $YK(x) \\vee SC(x)$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Phủ định của $Q$ cho clause (5) $\\neg YK(z)\\vee \\neg SC(z)\\vee \\neg TP(z)$. Từ $BS(An)$ giải với (1) ra $YK(An)$, giải với (3) ra $SC(An)$, sau đó giải tiếp với (5) và $TP(An)$ ra $\\text{False}$. [[OPT:3]] sai vì cả (1) và (3) đều chứa $\\neg BS$ cùng dấu âm."
  },
  {
    id: "c2b_038",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 2 — Đề thi D23 (Đề 7): Cho vị từ $CNTT(x)$ ($x$ là SV CNTT), $YT(x, y)$ ($x$ yêu thích môn $y$), $DK(x, y)$ ($x$ đăng ký môn $y$), hằng `Python`. Mệnh đề \"Mọi sinh viên ngành CNTT đều đăng ký học những môn mà mình yêu thích\" được biểu diễn chuẩn xác là gì?",
    options: [
      "$\\forall x, y\\, (CNTT(x) \\wedge YT(x, y) \\Rightarrow DK(x, y))$",
      "$\\forall x\\, (CNTT(x) \\Rightarrow DK(x, Python))$",
      "$\\exists x, y\\, (CNTT(x) \\wedge YT(x, y) \\wedge DK(x, y))$",
      "$\\forall x, y\\, (CNTT(x) \\wedge DK(x, y) \\Rightarrow YT(x, y))$"
    ],
    correctAnswers: [0],
    explanation: "Câu này nói về mọi sinh viên $x$ thuộc ngành CNTT và mọi môn học $y$ mà $x$ yêu thích, thì $x$ đều đăng ký học $y$: $\\forall x, y\\,(CNTT(x)\\wedge YT(x, y)\\Rightarrow DK(x, y))$."
  },
  {
    id: "c2b_039",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 2.5 & 2.6 (Ngân hàng TTNT): Cho KB:\n- $\\forall x\\,(Hoc(x) \\Rightarrow VanHoa(x))$\n- $\\forall x\\,(Trom(x) \\Rightarrow \\neg VanHoa(x))$\n- $\\exists x\\,(Trom(x) \\wedge ThongMinh(x))$\nTruy vấn: \"Có một số người thông minh không được đi học\": $\\exists x\\,(ThongMinh(x) \\wedge \\neg Hoc(x))$. Những nhận định nào sau đây ĐÚNG?",
    options: [
      "Nếu chứng minh bằng **Suy diễn tiến**: từ Skolem $Trom(k), ThongMinh(k)$ suy ra $\\neg VanHoa(k)$, rồi dùng đối đảo (hoặc Modus Tollens) với $\\forall x(Hoc(x)\\Rightarrow VanHoa(x))$ suy ra $\\neg Hoc(k)$, kết hợp $ThongMinh(k)$ và Nhập đề tồn tại thu được truy vấn",
      "Nếu chứng minh bằng **Phép giải và phản chứng**: thêm phủ định truy vấn $\\neg ThongMinh(z) \\vee Hoc(z)$ vào tập clause và chứng minh ra $\\text{False}$",
      "Trong chứng minh phản chứng, từ $Trom(k)$, $ThongMinh(k)$ và các clause trên ta không thể suy ra $\\neg Hoc(k)$ nếu không dùng tới $\\neg VanHoa(y)\\vee \\neg Trom(y)$",
      "Câu truy vấn trên không thể suy ra từ KB vì KB không nhắc tới từ \"người thông minh không đi học\""
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Cả suy diễn tiến (Câu 2.5) và phép giải phản chứng (Câu 2.6) đều chứng minh được câu truy vấn là hệ quả logic của KB qua cầu nối `VanHoa`. [[OPT:3]] sai vì vai trò của suy diễn là rút ra tri thức mới từ KB."
  },
  {
    id: "c2b_040",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Chuyển hóa Bài tập 4 (slide trang 61): Cho KB:\n(1) Mọi máy tính xách tay đều nhẹ: $\\forall x\\,(Laptop(x)\\Rightarrow Light(x))$;\n(2) Máy tính ở phòng thực hành nhẹ nhưng không nhanh: $Light(LabPC) \\wedge \\neg Fast(LabPC)$;\n(3) Mọi máy tính xách tay đều nhanh: $\\forall x\\,(Laptop(x)\\Rightarrow Fast(x))$.\nĐể chứng minh \"Máy tính ở phòng thực hành không phải máy tính xách tay\" ($\\neg Laptop(LabPC)$) bằng phép giải và phản chứng, ta thêm clause nào và giải với clause nào để ra $\\text{False}$?",
    options: [
      "Thêm $Laptop(LabPC)$; giải với $\\neg Laptop(x)\\vee Fast(x)$ được $Fast(LabPC)$, rồi giải với $\\neg Fast(LabPC)$ thu được $\\text{False}$",
      "Thêm $\\neg Laptop(LabPC)$; giải với $\\neg Laptop(x)\\vee Light(x)$ thu được $\\text{False}$",
      "Thêm $Laptop(LabPC)$; giải với $\\neg Laptop(x)\\vee Light(x)$ được $Light(LabPC)$, rồi giải với $Light(LabPC)$ thu được $\\text{False}$",
      "Không cần thêm gì vì $Light(LabPC)$ đã mâu thuẫn với $Fast(LabPC)$"
    ],
    correctAnswers: [0],
    explanation: "Truy vấn là $\\neg Laptop(LabPC)$, nên phủ định của nó là $Laptop(LabPC)$. Giải $Laptop(LabPC)$ với clause của (3) là $\\neg Laptop(x)\\vee Fast(x)$ thu được $Fast(LabPC)$, mâu thuẫn ngay với $\\neg Fast(LabPC)$ từ (2) $\\to \\text{False}$!"
  },
  {
    id: "c2b_041",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Dịch câu: \"Không có cây nấm đỏ nào độc cả\" sang logic vị từ (slide trang 23–24). Những cách viết nào sau đây diễn đạt ĐÚNG hoàn toàn phát biểu trên?",
    options: [
      "$\\forall x\\, (Mushroom(x) \\wedge Red(x) \\Rightarrow \\neg Poisonous(x))$",
      "$\\neg \\exists x\\, (Mushroom(x) \\wedge Red(x) \\wedge Poisonous(x))$",
      "$\\neg \\forall x\\, (Mushroom(x) \\wedge Red(x) \\Rightarrow Poisonous(x))$",
      "$\\exists x\\, (Mushroom(x) \\wedge Red(x) \\wedge \\neg Poisonous(x))$"
    ],
    correctAnswers: [0, 1],
    explanation: "Slide trang 24 (câu 5): $\\forall x\\,(Mushroom(x)\\wedge Red(x)\\Rightarrow \\neg Poisonous(x))$ tương đương logic với $\\neg\\exists x\\,(Mushroom(x)\\wedge Red(x)\\wedge Poisonous(x))$ (\"Không tồn tại cây nấm đỏ nào có độc\"). [[OPT:2]] chỉ có nghĩa \"Không phải mọi cây nấm đỏ đều độc\" (vẫn có thể có vài cây độc), còn [[OPT:3]] chỉ nói \"Có ít nhất một cây nấm đỏ không độc\"."
  },
  {
    id: "c2b_042",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Dịch câu: \"Tất cả học sinh đều vượt qua kỳ thi trừ một bạn\" (dùng `Student(x)` và `Pass(x)` như slide trang 23–24):",
    options: [
      "$\\exists x\\, ((Student(x) \\wedge \\neg Pass(x)) \\wedge \\forall y\\, (Student(y) \\wedge (y \\neq x) \\Rightarrow Pass(y)))$",
      "$\\exists x\\, (Student(x) \\wedge \\neg Pass(x))$",
      "$\\forall x\\, (Student(x) \\Rightarrow Pass(x))$",
      "$\\exists x\\, (Student(x) \\wedge \\neg Pass(x) \\wedge \\forall y\\, (y \\neq x \\wedge Pass(y)))$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 24 (câu 8): Phải tồn tại một học sinh $x$ không qua (`Student(x) ∧ ¬Pass(x)`) VÀ mọi học sinh $y$ khác $x$ đều phải qua (`∀y (Student(y) ∧ (y ≠ x) ⇒ Pass(y))`). [[OPT:1]] chỉ nói có ít nhất một học sinh trượt; [[OPT:3]] thiếu điều kiện `Student(y) ⇒` ở $\\forall y$."
  },
  {
    id: "c2b_043",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Thực hiện phép hợp nhất cho cặp biểu thức: $p = P(x, f(y), z)$ và $q = P(g(a), f(g(b)), x)$. Hợp tử tổng quát nhất (MGU) là gì?",
    options: [
      "$\\{x / g(a),\\; y / g(b),\\; z / g(a)\\}$",
      "$\\{x / g(a),\\; y / b,\\; z / x\\}$",
      "Không thể hợp nhất được vì $x$ xuất hiện ở hai vị trí khác nhau",
      "$\\{x / a,\\; y / b,\\; z / a\\}$"
    ],
    correctAnswers: [0],
    explanation: "Đối chiếu từng đối số: (1) $x$ với $g(a) \\implies x/g(a)$; (2) $f(y)$ với $f(g(b)) \\implies y/g(b)$; (3) $z$ với $x$ (sau khi đã thế $x/g(a)$) $\\implies z/g(a)$. Thử lại: $\\text{SUBST}(\\theta, p) = P(g(a), f(g(b)), g(a)) = \\text{SUBST}(\\theta, q)$."
  },
  {
    id: "c2b_044",
    chapter: "2b",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Chuẩn hóa công thức vị từ sau (Ví dụ slide trang 60) về dạng các clause (loại bỏ lượng từ $\\forall$ và tách phép $\\wedge$): $$\\forall x\\, \\big(P(x) \\Rightarrow (\\forall y\\,(P(y) \\Rightarrow P(f(x, y))) \\wedge \\neg \\forall y\\,(Q(x, y) \\Rightarrow P(y)))\\big)$$ Câu tuyển nào sau đây là MỘT trong các clause kết quả đúng?",
    options: [
      "$\\neg P(x) \\vee \\neg P(y) \\vee P(f(x, y))$",
      "$\\neg P(x) \\vee P(y) \\vee \\neg P(f(x, y))$",
      "$\\neg P(x) \\vee \\neg Q(x, g(x))$ (phủ định nhầm dấu của $Q$)",
      "$P(x) \\vee Q(x, g(x))$"
    ],
    correctAnswers: [0],
    explanation: "Biến đổi: (1) Khử $\\Rightarrow$ và đưa $\\neg$ vào $\\neg\\forall y(\\neg Q(x,y)\\vee P(y)) \\equiv \\exists y(Q(x,y)\\wedge \\neg P(y))$. (2) Đổi tên biến riêng $\\exists z$ rồi Skolem hóa thành $z=g(x)$. (3) Phân phối $\\neg P(x)\\vee$ và tách 3 clause: $\\neg P(x)\\vee\\neg P(y)\\vee P(f(x,y))$, $\\neg P(x)\\vee Q(x,g(x))$, $\\neg P(x)\\vee\\neg P(g(x))$."
  },
  {
    id: "c2b_045",
    chapter: "2b",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Chuyển hóa Bài tập 6 kinh điển (slide trang 63): Cho các thông tin:\n(1) Ông Ba nuôi một con chó: $\\exists x\\,(Cho(x) \\wedge Nuoi(Ba, x))$\n(2) Hoặc ông Ba hoặc ông Am đã giết con mèo Bibi: $Giet(Ba, Bibi) \\vee Giet(Am, Bibi)$\n(3) Mọi người nuôi chó đều yêu động vật: $\\forall x\\,((\\exists y\\,(Cho(y) \\wedge Nuoi(x, y))) \\Rightarrow YeuDV(x))$\n(4) Ai yêu quý động vật cũng không giết động vật: $\\forall x, z\\,(YeuDV(x) \\wedge DongVat(z) \\Rightarrow \\neg Giet(x, z))$\n(5) Chó mèo đều là động vật (Bibi là mèo): $Meo(Bibi),\\; \\forall z\\,(Meo(z)\\Rightarrow DongVat(z))$\nDùng suy diễn logic, những kết luận nào sau đây ĐÚNG?",
    options: [
      "Từ (1) và (3) suy ra ông Ba yêu động vật: $YeuDV(Ba)$",
      "Từ (5) suy ra Bibi là động vật: $DongVat(Bibi)$",
      "Từ (4), $YeuDV(Ba)$ và $DongVat(Bibi)$ suy ra $\\neg Giet(Ba, Bibi)$, kết hợp với (2) bằng phép giải đơn vị kết luận $Giet(Am, Bibi)$ (ông Am đã giết Bibi)",
      "Không đủ dữ kiện để kết luận ai giết mèo Bibi"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Từ `Nuoi(Ba, C)` và `Cho(C)` kết hợp (3) suy ra `YeuDV(Ba)`. Từ `Meo(Bibi)` suy ra `DongVat(Bibi)`. Kết hợp (4) suy ra `¬Giet(Ba, Bibi)`. Giải với `Giet(Ba, Bibi) ∨ Giet(Am, Bibi)` suy ra `Giet(Am, Bibi)`. Vậy ông Am là thủ phạm!"
  }
];

