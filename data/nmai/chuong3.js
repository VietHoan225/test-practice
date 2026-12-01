window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.chuong3 = [
  {
    id: "c3_001",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo bài giảng Chương 3, vì sao logic cổ điển (mệnh đề, vị từ) gặp hạn chế khi suy diễn trong thế giới thực và cần tới suy diễn xác suất?",
    options: [
      "Thế giới thực luôn chứa yếu tố ngẫu nhiên, thiếu thông tin thực tế hoặc lý thuyết chưa đầy đủ",
      "Các bài toán thực tế có quá nhiều yếu tố phức tạp không thể biểu diễn hết, và dữ liệu đo đạc từ cảm biến thường có sai số",
      "Logic cổ điển đòi hỏi tri thức rõ ràng, đầy đủ, chắc chắn và không mâu thuẫn",
      "Logic cổ điển không thể biểu diễn các biến kiểu Boolean (Đúng/Sai)"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide `3_Prob Inference` trang 4–5 nêu 5 yếu tố làm tri thức không rõ ràng: yếu tố ngẫu nhiên, lý thuyết không rõ ràng, thiếu thông tin thực tế, các yếu tố quá lớn/phức tạp, và sai số thiết bị đo; trong khi logic cổ điển đòi hỏi tri thức chắc chắn và không mâu thuẫn. Phương án [[OPT:3]] sai vì logic cổ điển chuyên dùng giá trị Đúng/Sai."
  },
  {
    id: "c3_002",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Sự khác biệt cơ bản giữa **Logic mờ (Fuzzy Logic)** và **Suy diễn xác suất (Probabilistic Inference)** theo slide trang 6 là gì?",
    options: [
      "Logic mờ cho phép biểu thức nhận giá trị chân lý (mức độ đúng) trong khoảng $[0, 1]$; còn suy diễn xác suất biểu diễn mức độ tin tưởng (niềm tin) rằng một sự kiện đúng hay sai bằng xác suất",
      "Logic mờ chỉ dùng hai giá trị $0$ và $1$, còn suy diễn xác suất dùng nhiều giá trị",
      "Suy diễn xác suất không sử dụng lý thuyết xác suất để tính toán",
      "Logic mờ luôn đòi hỏi đồ thị có hướng không chu trình (DAG)"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 6 & 8: Logic đa trị dùng nhiều giá trị ngoài đúng/sai; Logic mờ cho phép biểu thức mang mức độ đúng trong $[0, 1]$; Suy diễn xác suất gán số đo niềm tin theo lý thuyết xác suất cho sự kiện/công thức. [[OPT:3]] sai vì DAG thuộc Mạng Bayes."
  },
  {
    id: "c3_003",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo slide trang 11, những tiên đề và tính chất cơ bản nào của xác suất là ĐÚNG?",
    options: [
      "$0 \\le P(A = a) \\le 1$ với mọi $a$ thuộc miền giá trị của $A$, và $P(\\text{True}) = 1,\\; P(\\text{False}) = 0$",
      "$P(A \\vee B) = P(A) + P(B) - P(A \\wedge B)$",
      "$\\sum_{a} P(A = a) = 1$ (tổng lấy theo tất cả giá trị $a$ có thể có của biến ngẫu nhiên $A$)",
      "$P(A) = P(A \\wedge B) - P(A \\wedge \\neg B)$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 11 liệt kê 3 tiên đề ($0\\le P(A=a)\\le 1$; $P(\\text{True})=1, P(\\text{False})=0$; $P(A\\vee B) = P(A)+P(B)-P(A\\wedge B)$) và tính chất $P(A) = P(A\\wedge B) + P(A\\wedge \\neg B)$ (nên [[OPT:3]] sai dấu trừ)."
  },
  {
    id: "c3_004",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Nếu bài toán có $n$ biến ngẫu nhiên nhị phân (mỗi biến nhận 2 giá trị $\\{T, F\\}$), kích thước của **bảng phân bố xác suất đồng thời đầy đủ** (Full Joint Probability Distribution) là bao nhiêu dòng?",
    options: [
      "$2^n$",
      "$2n$",
      "$n^2$",
      "$n!$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 12 & 26: Phân bố xác suất đồng thời đầy đủ liệt kê xác suất cho tất cả các tổ hợp giá trị của tất cả biến ngẫu nhiên. Với $n$ biến nhị phân có $2^n$ tổ hợp, kích thước tăng theo hàm mũ của số biến nên không thực tế khi $n$ lớn."
  },
  {
    id: "c3_005",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Định nghĩa xác suất điều kiện $P(A \\mid B)$ (với $P(B) > 0$) và quy tắc tích tương ứng là gì?",
    options: [
      "$P(A \\mid B) = \\frac{P(A \\wedge B)}{P(B)} \\implies P(A, B) = P(A \\mid B) P(B)$",
      "$P(A \\mid B) = \\frac{P(A)}{P(B)} \\implies P(A, B) = P(A) P(B)$",
      "$P(A \\mid B) = \\frac{P(A) + P(B)}{P(A \\wedge B)}$",
      "$P(A \\mid B) = 1 - P(B \\mid A)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 14 & 16: $P(A \\mid B) = \\frac{P(A, B)}{P(B)}$, suy ra $P(A, B) = P(A\\mid B)P(B)$. [[OPT:1]] chỉ đúng khi $A, B$ độc lập; [[OPT:2]] và [[OPT:3]] sai công thức xác suất điều kiện."
  },
  {
    id: "c3_006",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Biểu thức nào dưới đây là phát biểu đúng của **Quy tắc chuỗi (Chain Rule)** cho 4 biến $A, B, C, D$?",
    options: [
      "$P(A, B, C, D) = P(A \\mid B, C, D)\\, P(B \\mid C, D)\\, P(C \\mid D)\\, P(D)$",
      "$P(A, B, C, D) = P(A)\\, P(B)\\, P(C)\\, P(D)$",
      "$P(A, B, C, D) = P(A \\mid B)\\, P(B \\mid C)\\, P(C \\mid D)\\, P(D \\mid A)$",
      "$P(A, B, C, D) = P(A \\mid B, C, D) + P(B \\mid C, D) + P(C \\mid D) + P(D)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 16: Quy tắc chuỗi $P(A, B, C, D) = P(A \\mid B, C, D)\\, P(B \\mid C, D)\\, P(C \\mid D)\\, P(D)$. [[OPT:1]] chỉ đúng khi 4 biến độc lập hoàn toàn; [[OPT:2]] tạo chu trình sai; [[OPT:3]] cộng xác suất thay vì nhân."
  },
  {
    id: "c3_007",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Hai biến $A$ và $B$ được gọi là **độc lập xác suất** với nhau, và **độc lập có điều kiện** khi biết $C$, lần lượt khi nào?",
    options: [
      "Độc lập: $P(A \\mid B) = P(A)$ (tương đương $P(A,B) = P(A)P(B)$); Độc lập có điều kiện khi biết $C$: $P(A \\mid B, C) = P(A \\mid C)$ (tương đương $P(A,B \\mid C) = P(A\\mid C)P(B\\mid C)$)",
      "Độc lập: $P(A, B) = 0$; Độc lập có điều kiện khi biết $C$: $P(A \\mid B, C) = P(C)$",
      "Độc lập: $P(A \\mid B) = 1$; Độc lập có điều kiện khi biết $C$: $P(A, B \\mid C) = 0$",
      "Độc lập: $P(A) + P(B) = 1$; Độc lập có điều kiện khi biết $C$: $P(A \\mid B) = P(C)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 18: $A$ độc lập với $B$ nghĩa là biết $B$ không thêm thông tin về $A$: $P(A\\mid B) = P(A) \\Leftrightarrow P(A,B) = P(A)P(B)$. $A$ độc lập có điều kiện với $B$ khi biết $C$ nghĩa là khi đã biết $C$ thì biết thêm $B$ không đổi phân bố của $A$: $P(A\\mid B, C) = P(A\\mid C)$."
  },
  {
    id: "c3_008",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi suy diễn $P(A \\mid B, C)$ bằng Quy tắc Bayes và biết $B, C$ **độc lập có điều kiện khi biết $A$**, công thức rút gọn đúng là gì?",
    options: [
      "$P(A \\mid B, C) = \\frac{P(B \\mid A)\\, P(C \\mid A)\\, P(A)}{P(B, C)}$",
      "$P(A \\mid B, C) = \\frac{P(A \\mid B)\\, P(A \\mid C)}{P(A)}$",
      "$P(A \\mid B, C) = P(B \\mid A)\\, P(C \\mid A)\\, P(A)$",
      "$P(A \\mid B, C) = \\frac{P(B \\mid C)\\, P(A)}{P(B, C)}$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 23: Theo Bayes, $P(A\\mid B,C) = \\frac{P(B,C\\mid A)P(A)}{P(B,C)}$. Nhờ $B, C$ độc lập có điều kiện khi biết $A$ nên $P(B,C\\mid A) = P(B\\mid A)P(C\\mid A)$. Lưu ý mẫu số $P(B,C)$ có thể tìm bằng chuẩn tắc hóa $P(A\\mid B,C) + P(\\neg A\\mid B,C) = 1$ (không thể bỏ $P(B,C)$ như ở [[OPT:2]] nếu muốn tính đúng giá trị xác suất)."
  },
  {
    id: "c3_009",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Mục đích của kỹ thuật **chuẩn tắc hóa (Normalization)** khi tính $P(B \\mid A)$ và $P(\\neg B \\mid A)$ bằng quy tắc Bayes là gì?",
    options: [
      "Loại bỏ nhu cầu phải tính trực tiếp mẫu số chung $P(A)$ bằng cách dùng ràng buộc $P(B \\mid A) + P(\\neg B \\mid A) = 1$",
      "Biến các xác suất điều kiện thành số nguyên dương",
      "Chuyển mạng Bayes có chu trình thành mạng không chu trình",
      "Thay thế tất cả xác suất tiên nghiệm bằng $0.5$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 22: Do $P(B\\mid A) = \\frac{P(A\\mid B)P(B)}{P(A)}$ và $P(\\neg B\\mid A) = \\frac{P(A\\mid \\neg B)P(\\neg B)}{P(A)}$ có chung mẫu số $P(A)$, ta tính hai tử số $u_1, u_2$ rồi chia cho tổng $u_1 + u_2 = P(A)$ để thu được xác suất chính xác mà không cần biết trước $P(A)$."
  },
  {
    id: "c3_010",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Một **Mạng Bayes (Bayesian Network)** được định nghĩa gồm 2 phần nào sau đây?",
    options: [
      "Phần thứ nhất là một **đồ thị có hướng, không chu trình (DAG)**, trong đó mỗi nút ứng với một biến ngẫu nhiên và mỗi cung có hướng biểu diễn quan hệ phụ thuộc trực tiếp từ nút cha tới nút con",
      "Phần thứ hai là **bảng xác suất điều kiện (CPT)** cho mỗi nút, chứa xác suất của nút đó khi biết các tổ hợp giá trị của tập nút cha mẹ $\\text{parents}(X_i)$",
      "Một đồ thị vô hướng cho phép có chu trình để biểu diễn tương quan hai chiều",
      "Một cây quyết định phân chia dữ liệu theo Information Gain"
    ],
    correctAnswers: [0, 1],
    explanation: "Slide trang 31: Mạng Bayes gồm (1) đồ thị có hướng, không chu trình (DAG) biểu diễn cấu trúc quan hệ nhân quả/phụ thuộc và (2) bảng xác suất điều kiện (CPT) tại mỗi nút. [[OPT:2]] sai vì mạng Bayes bắt buộc có hướng và không chu trình; [[OPT:3]] thuộc Chương 4."
  },
  {
    id: "c3_011",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong Mạng Bayes, những phát biểu nào sau đây về **tính chất độc lập xác suất** của một nút $V$ là ĐÚNG theo slide trang 32?",
    options: [
      "Mỗi nút $V$ độc lập có điều kiện với tất cả các nút **không phải là hậu duệ** của $V$, nếu biết giá trị các nút cha của $V$",
      "Mỗi nút $V$ độc lập có điều kiện với tất cả các nút khác trên mạng nếu biết giá trị tất cả nút cha, nút con và nút cha của các nút con (Markov blanket)",
      "Mỗi nút $V$ độc lập với toàn bộ các nút khác trong mạng ngay cả khi không biết nút cha của $V$",
      "Mỗi nút $V$ độc lập với nút cha của nó nếu biết giá trị các nút anh em"
    ],
    correctAnswers: [0, 1],
    explanation: "Slide trang 32 nêu đúng 2 tính chất: (1) Mỗi nút $V$ độc lập với tất cả các nút không phải hậu duệ của $V$ nếu biết giá trị các nút cha của $V$; (2) Mỗi nút độc lập có điều kiện với tất cả các nút khác trên mạng nếu biết tập nút cha, nút con và nút cha của các nút con. [[OPT:2]] và [[OPT:3]] đều sai."
  },
  {
    id: "c3_012",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Công thức tổng quát tính xác suất đồng thời đầy đủ của một tổ hợp giá trị $(x_1, x_2, \\dots, x_n)$ từ Mạng Bayes là gì?",
    options: [
      "$P(X_1 = x_1, \\dots, X_n = x_n) = \\prod_{i=1}^{n} P(X_i = x_i \\mid \\text{parents}(X_i))$",
      "$P(X_1 = x_1, \\dots, X_n = x_n) = \\sum_{i=1}^{n} P(X_i = x_i \\mid \\text{parents}(X_i))$",
      "$P(X_1 = x_1, \\dots, X_n = x_n) = \\prod_{i=1}^{n} P(X_i = x_i)$",
      "$P(X_1 = x_1, \\dots, X_n = x_n) = \\prod_{i=1}^{n} P(\\text{parents}(X_i) \\mid X_i = x_i)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 35: $P(x_1, \\dots, x_n) = \\prod_{i=1}^n P(X_i = x_i \\mid \\text{parents}(X_i))$. [[OPT:1]] sai vì cộng thay vì nhân; [[OPT:2]] sai vì bỏ qua điều kiện phụ thuộc vào cha; [[OPT:3]] đảo ngược chiều điều kiện."
  },
  {
    id: "c3_013",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi xây dựng Mạng Bayes bằng tay (slide trang 37 & 41–42), những nhận xét nào sau đây về **thứ tự sắp xếp các biến** là ĐÚNG?",
    options: [
      "Nên sắp xếp các biến theo chiều **nhân $\\to$ quả** (nút nguyên nhân đứng trước nút kết quả) để thu được đồ thị thưa nhất và bảng CPT gọn nhất",
      "Nếu chọn thứ tự đảo ngược (nút kết quả/triệu chứng đứng trước nút nguyên nhân), mạng vẫn biểu diễn được phân bố xác suất nhưng phải thêm nhiều cung hơn và CPT phức tạp hơn",
      "Tại bước thêm biến $X_i$, ta chọn $\\text{parents}(X_i)$ là tập nhỏ nhất các nút đã có sao cho $X_i$ độc lập có điều kiện với tất cả các nút trước đó khi biết $\\text{parents}(X_i)$",
      "Thứ tự biến không ảnh hưởng gì tới số lượng cung và kích thước bảng xác suất điều kiện của mạng"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 37–42 minh họa bằng ví dụ Báo trộm–Động đất–Chuông–Nam–Việt: thứ tự nhân-quả $(T, Đ, C, N, V)$ chỉ cần 4 cung rất gọn; nếu đảo thứ tự $(N, V, C, T, Đ)$ phải thêm cả cung giữa $N\\to V$, $C\\to Đ$ và $T\\to Đ$ phức tạp hơn nhiều (nên [[OPT:3]] sai)."
  },
  {
    id: "c3_014",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong khái niệm **d-phân cách (d-separation)** trên Mạng Bayes, thế nào là một **nút xung đột (collider)** trên một đường đi vô hướng nối giữa hai nút?",
    options: [
      "Là nút có hai cung liền kề trên đường đi **cùng hướng mũi tên đi vào nút đó** (dạng $A \\to C \\leftarrow B$)",
      "Là nút có hai cung liền kề cùng hướng mũi tên đi ra khỏi nút đó (dạng $A \\leftarrow C \\to B$)",
      "Là nút có một cung đi vào và một cung đi ra (dạng $A \\to C \\to B$)",
      "Là nút gốc không có nút cha nào trong toàn bộ mạng"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 47: Đường đi không bị phong tỏa (không điều kiện) là đường đi không có hai cung liền kề hướng vào nhau; nút có hai cung hướng vào ($\\to C \\leftarrow$) gọi là nút xung đột (collider). Nếu một nút xung đột và mọi hậu duệ của nó đều KHÔNG thuộc tập bằng chứng $E$, đường đi qua nó bị phong tỏa."
  },
  {
    id: "c3_015",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Xét cấu trúc chữ V hội tụ: $T \\to C \\leftarrow Đ$ (Trộm $T$ và Động đất $Đ$ cùng gây ra Chuông kêu $C$). Theo **Quy tắc 1 và Quy tắc 3 của d-phân cách**, tính độc lập giữa $T$ và $Đ$ thay đổi thế nào khi chưa biết $C$ và khi đã biết $C = \\text{True}$?",
    options: [
      "Khi chưa biết $C$ (và hậu duệ của $C$), $T$ và $Đ$ **độc lập** (bị nút xung đột $C$ phong tỏa); khi đã biết $C = \\text{True}$, $T$ và $Đ$ trở nên **phụ thuộc** (giải thích thay thế — nếu biết có động đất thì xác suất có trộm giảm đi)",
      "Khi chưa biết $C$, $T$ và $Đ$ phụ thuộc nhau; khi biết $C$, chúng trở nên độc lập",
      "Trong cả hai trường hợp (biết hoặc không biết $C$), $T$ và $Đ$ luôn độc lập",
      "Trong cả hai trường hợp, $T$ và $Đ$ luôn phụ thuộc nhau"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 47 & 49: Khi chưa quan sát nút xung đột $C$ (hay hậu duệ của $C$), đường $T \\to C \\leftarrow Đ$ bị phong tỏa $\\implies T$ và $Đ$ độc lập không điều kiện. Theo Quy tắc 3, khi $C \\in E$ (hoặc hậu duệ của $C$ thuộc $E$), nút xung đột $C$ mở khóa đường đi khiến $T$ và $Đ$ d-kết nối (phụ thuộc có điều kiện — hiện tượng \"explaining away\")."
  },
  {
    id: "c3_016",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Xét cấu trúc phân nhánh từ một nguyên nhân chung: $N \\leftarrow C \\to V$ (Chuông $C$ làm Nam $N$ gọi điện và Việt $V$ gọi điện). Theo **Quy tắc 1 và Quy tắc 2 của d-phân cách**, phát biểu nào sau đây ĐÚNG?",
    options: [
      "Khi CHƯA biết $C$, $N$ và $V$ phụ thuộc (d-kết nối, không có nút xung đột); khi ĐÃ BIẾT giá trị của $C$, $N$ và $V$ độc lập có điều kiện (bị $C$ phong tỏa)",
      "Khi CHƯA biết $C$, $N$ và $V$ độc lập; khi ĐÃ BIẾT $C$, $N$ và $V$ phụ thuộc",
      "Khi đã biết $C$, đường đi $N \\leftarrow C \\to V$ vẫn không bị phong tỏa",
      "$C$ là nút xung đột nên luôn mở đường đi khi $C \\in E$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 45–48: Trên đường $N \\leftarrow C \\to V$, hai cung đều hướng RA khỏi $C$ nên $C$ KHÔNG phải nút xung đột! Do đó khi $E = \\emptyset$, đường đi không bị phong tỏa $\\implies N$ và $V$ d-kết nối (phụ thuộc). Khi $E = \\{C\\}$, đường đi đi qua $C \\in E$ và $C$ không phải nút xung đột nên bị phong tỏa $\\implies N$ và $V$ độc lập có điều kiện khi biết $C$."
  },
  {
    id: "c3_017",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Độ phức tạp tính toán của bài toán **suy diễn chính xác trên một Mạng Bayes tổng quát** (bất kỳ) là gì?",
    options: [
      "Bài toán NP-đầy đủ (NP-hard / NP-complete, tăng theo hàm mũ trong trường hợp xấu nhất)",
      "Luôn có độ phức tạp tuyến tính $O(n)$ với mọi cấu trúc đồ thị",
      "Luôn là $O(n \\log n)$",
      "Luôn là $O(1)$ vì đã có bảng CPT"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 54 & 68 nêu rõ: \"Suy diễn nói chung trên mạng Bayes là bài toán NP đầy đủ!\". Chỉ có trường hợp riêng mạng liên kết đơn (Polytree) mới có thuật toán tuyến tính."
  },
  {
    id: "c3_018",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    image: "assets/c3_polytree.png",
    question: "Trong Mạng Bayes (slide trang 55), một mạng được gọi là có dạng **liên kết đơn (Polytree)** khi nào?",
    options: [
      "Khi giữa hai nút bất kỳ trên đồ thị (bỏ qua hướng của các cung) có **không quá một** đường đi (tức đồ thị vô hướng nền là cây / không có vòng vô hướng)",
      "Khi mỗi nút trong mạng có tối đa một nút cha",
      "Khi đồ thị có ít nhất một chu trình có hướng",
      "Khi mạng chỉ có đúng 2 tầng nút"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 55: \"Khi mạng có dạng liên kết đơn (poly tree): giữa hai nút bất kỳ không có quá một đường đi\" (tính theo đường đi không xét hướng mũi tên). Tồn tại thuật toán suy diễn chính xác với độ phức tạp tuyến tính cho Polytree."
  },
  {
    id: "c3_019",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong suy diễn cho trường hợp đơn giản khi bằng chứng $E$ và kết quả $Q$ có liên kết trực tiếp, **Suy diễn nhân quả** và **Suy diễn chẩn đoán** được phân biệt như thế nào?",
    options: [
      "Suy diễn nhân quả (trên xuống): tính $P(Q \\mid E)$ khi $E$ là nút **cha** của $Q$; Suy diễn chẩn đoán (dưới lên): tính $P(Q \\mid E)$ khi $E$ là nút **con** của $Q$",
      "Suy diễn nhân quả: $E$ là nút con của $Q$; Suy diễn chẩn đoán: $E$ là nút cha của $Q$",
      "Suy diễn nhân quả chỉ dùng lấy mẫu; Suy diễn chẩn đoán không dùng quy tắc Bayes",
      "Cả hai đều chỉ áp dụng khi $E$ và $Q$ không có đường nối với nhau"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 57–64: Suy diễn nhân quả (causal, từ nguyên nhân xuống kết quả) khi $E$ là cha của $Q$; Suy diễn chẩn đoán (diagnostic, từ triệu chứng/kết quả lên nguyên nhân) khi $E$ là con của $Q$ — ta thường biến đổi suy diễn chẩn đoán về suy diễn nhân quả bằng quy tắc Bayes."
  },
  {
    id: "c3_020",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Về phương pháp **suy diễn xấp xỉ bằng cách lấy mẫu (Direct Sampling / Rejection Sampling)** trên Mạng Bayes (slide trang 68–72), những phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Các biến được lấy mẫu theo thứ tự topo trên mạng: nút cha mẹ được lấy mẫu trước, nút con được lấy mẫu sau theo phân bố xác suất điều kiện ứng với giá trị nút cha vừa sinh",
      "Để ước lượng $P(E_1 \\mid E_2)$ với $N$ mẫu sinh ra, ta đếm $N_c$ là số mẫu thỏa mãn $E_2$ và $N_s$ là số mẫu thỏa mãn đồng thời cả $E_1$ và $E_2$, rồi tính $P(E_1 \\mid E_2) \\approx \\frac{N_s}{N_c}$",
      "Khi số lượng mẫu $N$ đủ lớn, tỷ lệ $\\frac{N_s}{N_c}$ hội tụ về xác suất điều kiện chính xác $P(E_1 \\mid E_2)$",
      "Trong khi lấy mẫu, phải sinh giá trị của các nút lá trước rồi mới sinh ngược lên các nút gốc"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 69–72: Lấy mẫu đi từ cha xuống con (cha trước, con sau) theo CPT; khi ước lượng $P(E_1\\mid E_2)$, lấy $N_s / N_c$ với $N_c$ là số mẫu khớp bằng chứng $E_2$ và $N_s$ là số mẫu khớp cả $E_1, E_2$. Phương án [[OPT:3]] ngược thứ tự topo nên sai."
  },
  {
    id: "c3_021",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "exam",
    question: "Khi đọc đề bài toán xây dựng Mạng Bayes dạng cây chẩn đoán chuẩn trong đề thi PTIT (như Đề mẫu D23 Đề 1: Hút thuốc $H$ ảnh hưởng Ung thư $U$, Ung thư $U$ gây Ho ra máu $M$ và Đau ngực $D$), cấu trúc các cung có hướng của mạng là gì?",
    options: [
      "$H \\to U$, $U \\to M$ và $U \\to D$ (trong đó $M$ và $D$ độc lập có điều kiện khi biết $U$)",
      "$M \\to U$, $D \\to U$ và $U \\to H$",
      "$H \\to M$, $H \\to D$ và $U \\to H$",
      "$H \\to U$, $M \\to D$ và $U \\to M$"
    ],
    correctAnswers: [0],
    explanation: "Theo nguyên tắc nhân quả: Hút thuốc ($H$) là nguyên nhân làm tăng nguy cơ Ung thư ($U$) $\\implies H \\to U$. Ung thư ($U$) gây ra hai triệu chứng Ho ra máu ($M$) và Đau ngực ($D$) $\\implies U \\to M$ và $U \\to D$. Khi biết $U$, hai triệu chứng $M$ và $D$ độc lập có điều kiện với nhau."
  },
  {
    id: "c3_022",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "exam",
    question: "Giả sử có một loại virus $V$ gây ra 3 triệu chứng độc lập có điều kiện khi biết $V$: mất file ($F$), chạy chậm ($C$) và tự khởi động lại ($R$) (như Đề thi D23 Đề 1 - Câu 3). Những đẳng thức nào sau đây ĐÚNG?",
    options: [
      "$P(V, F, C, \\neg R) = P(V)\\, P(F \\mid V)\\, P(C \\mid V)\\, P(\\neg R \\mid V)$",
      "$P(C) = P(C \\mid V)\\, P(V) + P(C \\mid \\neg V)\\, P(\\neg V)$",
      "$P(V \\mid C) = \\frac{P(C \\mid V)\\, P(V)}{P(C)}$",
      "$P(F, C) = P(F)\\, P(C)$ (hai triệu chứng luôn độc lập không điều kiện kể cả khi chưa biết $V$)"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Cấu trúc mạng là $V \\to F$, $V \\to C$, $V \\to R$. Nhờ tính độc lập có điều kiện khi biết $V$, xác suất đồng thời tách tích theo ([[OPT:0]]), xác suất biên của $C$ tính theo công thức xác suất toàn phần ([[OPT:1]]), và suy diễn chẩn đoán $P(V\\mid C)$ dùng Bayes ([[OPT:2]]). Phương án [[OPT:3]] SAI vì $F$ và $C$ chỉ độc lập *có điều kiện khi biết $V$*, còn khi chưa biết $V$ thì $F\\leftarrow V\\to C$ không bị phong tỏa nên chúng phụ thuộc nhau!"
  },
  {
    id: "c3_023",
    chapter: "3",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Cho một Mạng Bayes gồm $n$ biến nhị phân, trong đó một nút $X$ có đúng $k$ nút cha đều là biến nhị phân. Bảng xác suất điều kiện (CPT) gắn tại nút $X$ cần lưu tối thiểu bao nhiêu tham số xác suất độc lập (với mỗi dòng tổng $P(X=T|\\dots)+P(X=F|\\dots)=1$)?",
    options: [
      "$2^k$ tham số",
      "$2^{k+1}$ tham số",
      "$k$ tham số",
      "$2n$ tham số"
    ],
    correctAnswers: [0],
    explanation: "Với $k$ nút cha nhị phân, có $2^k$ tổ hợp giá trị của các nút cha. Tại mỗi tổ hợp cha, vì $X$ cũng là biến nhị phân nên $P(X=F\\mid \\text{pa}) = 1 - P(X=T\\mid \\text{pa})$, chỉ cần lưu 1 số $P(X=T\\mid \\text{pa})$. Do đó bảng CPT của nút $X$ chỉ cần $2^k$ tham số độc lập (ví dụ trong slide, nút có 2 cha chỉ ghi bảng 4 dòng cho $P(B=T\\mid H,A)$)."
  },
  {
    id: "c3_024",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Trong d-phân cách trên Mạng Bayes, xét một đường đi vô hướng nối giữa $x$ và $y$. Đường đi này bị **phong tỏa (blocked)** bởi tập bằng chứng $E$ khi nào?",
    options: [
      "Đường đi chứa ít nhất một nút $z \\in E$ mà $z$ KHÔNG phải là nút xung đột (tức $z$ là nút nối tiếp $A\\to z\\to B$ hoặc phân nhánh $A\\leftarrow z\\to B$)",
      "Đường đi chứa ít nhất một nút xung đột $c$ ($A\\to c\\leftarrow B$) sao cho CẢ $c$ VÀ mọi hậu duệ của $c$ đều KHÔNG nằm trong $E$",
      "Đường đi chứa một nút xung đột $c \\in E$",
      "Mọi đường đi có độ dài lớn hơn 2 đều tự động bị phong tỏa"
    ],
    correctAnswers: [0, 1],
    explanation: "Theo Quy tắc 1, 2, 3 (slide trang 47–49): một đường đi bị phong tỏa bởi $E$ nếu (1) có nút không xung đột thuộc $E$, hoặc (2) có nút xung đột mà cả bản thân nó lẫn mọi hậu duệ của nó đều không thuộc $E$. Ngược lại, nếu nút xung đột thuộc $E$ (hoặc có hậu duệ thuộc $E$), nó *mở khóa* đường đi ([[OPT:2]] sai)."
  },
  {
    id: "c3_025",
    chapter: "3",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    image: "assets/c3_bayes_bt1.png",
    question: "Cho mạng 5 nút chuẩn trong bài tập slide trang 65 & Ngân hàng đề: $H \\to B$, $A \\to B$, $A \\to C$, $B \\to D$. Những khẳng định nào sau đây về tính độc lập trên mạng này là ĐÚNG?",
    options: [
      "Mạng này có dạng **Polytree** vì bỏ hướng mũi tên ta thu được một cây (không có vòng vô hướng)",
      "Khi chưa biết biến nào ($E = \\emptyset$), $H$ và $A$ độc lập với nhau (bị nút xung đột $B$ phong tỏa)",
      "Khi đã biết $D$ (hậu duệ của nút xung đột $B$), $H$ và $A$ trở nên **phụ thuộc** (d-kết nối qua $H\\to B\\leftarrow A$)",
      "Khi đã biết $B$, $D$ và $A$ vẫn phụ thuộc nhau"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Xét mạng $H\\to B\\leftarrow A$, $A\\to C$, $B\\to D$: ([[OPT:0]]) đúng vì không có chu trình vô hướng (Polytree); ([[OPT:1]]) đúng vì $B$ là nút xung đột chưa được quan sát; ([[OPT:2]]) đúng vì $D$ là hậu duệ của nút xung đột $B$, biết $D$ mở đường $H\\to B\\leftarrow A$ theo Quy tắc 3; ([[OPT:3]]) SAI vì biết cha $B$ của $D$ sẽ phong tỏa mọi đường từ $D$ tới các nút không phải hậu duệ của $D$ (như $A, H, C$)."
  },
  // --- EXERCISE QUESTIONS (25: c3_026 .. c3_050) ---
  {
    id: "c3_026",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho bảng phân bố xác suất đồng thời đầy đủ của 3 biến nhị phân Chim ($C$), Non ($N$), Bay ($B$) như slide trang 12:\n\n| $C$ | $N$ | $B$ | $P$ |\n|---|---|---|---|\n| T | T | T | 0.0 |\n| T | T | F | 0.2 |\n| T | F | T | 0.04 |\n| T | F | F | 0.01 |\n| F | T | T | 0.01 |\n| F | T | F | 0.01 |\n| F | F | T | 0.23 |\n| F | F | F | 0.5 |\n\nTính xác suất điều kiện $P(\\neg C \\mid B)$ (slide trang 15):",
    options: [
      "$\\frac{0.24}{0.28} \\approx 0.857$",
      "$\\frac{0.24}{1.0} = 0.24$",
      "$\\frac{0.04}{0.28} \\approx 0.143$",
      "$\\frac{0.50}{0.72} \\approx 0.694$"
    ],
    correctAnswers: [0],
    explanation: "Từ bảng: $P(B=T) = 0.0 + 0.04 + 0.01 + 0.23 = 0.28$. Các dòng thỏa mãn $\\neg C \\wedge B$ ($C=F, B=T$) gồm $(F,T,T): 0.01$ và $(F,F,T): 0.23$, tổng bằng $0.24$. Do đó $P(\\neg C \\mid B) = \\frac{0.24}{0.28} = \\frac{6}{7} \\approx 0.857$."
  },
  {
    id: "c3_027",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Dựa vào bảng xác suất đồng thời $(C, N, B)$ ở slide trang 12 (Chim, Non, Bay), hãy tính xác suất một con **chim là chim già** ($P(\\neg N \\mid C)$) và $P(\\neg C \\mid B, \\neg N)$ (slide trang 13 & 17):",
    options: [
      "$P(\\neg N \\mid C) = 0.20$ và $P(\\neg C \\mid B, \\neg N) = \\frac{0.23}{0.27} \\approx 0.852$",
      "$P(\\neg N \\mid C) = 0.05$ và $P(\\neg C \\mid B, \\neg N) = 0.23$",
      "$P(\\neg N \\mid C) = 0.80$ và $P(\\neg C \\mid B, \\neg N) = 0.148$",
      "$P(\\neg N \\mid C) = 0.25$ và $P(\\neg C \\mid B, \\neg N) = 0.50$"
    ],
    correctAnswers: [0],
    explanation: "Tính trực tiếp từ bảng: $P(C) = 0.0 + 0.2 + 0.04 + 0.01 = 0.25$; $P(C, \\neg N) = 0.04 + 0.01 = 0.05 \\implies P(\\neg N\\mid C) = \\frac{0.05}{0.25} = 0.20$. Tương tự, $P(B, \\neg N) = 0.04 + 0.23 = 0.27$ và $P(\\neg C, B, \\neg N) = 0.23 \\implies P(\\neg C\\mid B, \\neg N) = \\frac{0.23}{0.27} \\approx 0.852$."
  },
  {
    id: "c3_028",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Ví dụ xét nghiệm bệnh (slide trang 20–21): Tỉ lệ dân số mắc bệnh $B$ là $P(B) = 0.008$. Xét nghiệm $A$ cho kết quả dương tính với $98\\%$ người có bệnh ($P(A\\mid B) = 0.98$) và $3\\%$ người không bệnh ($P(A\\mid \\neg B) = 0.03$). Một người có kết quả dương tính ($A$). Xác suất người đó thực sự bị bệnh $P(B \\mid A)$ gần nhất với giá trị nào?",
    options: [
      "$\\approx 0.209$ (tức $20.9\\%$, nhỏ hơn xác suất không bệnh $79.1\\%$)",
      "$0.98$ (tức $98\\%$)",
      "$0.00784$ (tức $0.784\\%$)",
      "$\\approx 0.791$ (tức $79.1\\%$)"
    ],
    correctAnswers: [0],
    explanation: "Ta có $P(A, B) = 0.98 \\times 0.008 = 0.00784$; $P(A, \\neg B) = 0.03 \\times 0.992 = 0.02976$. Tổng $P(A) = 0.00784 + 0.02976 = 0.0376$. Chuẩn hóa: $P(B\\mid A) = \\frac{0.00784}{0.0376} \\approx 0.2085$ ($20.9\\%$). [[OPT:1]] nhầm $P(B\\mid A)$ với $P(A\\mid B)$; [[OPT:2]] quên chia cho $P(A)$."
  },
  {
    id: "c3_029",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Ví dụ bệnh gan (slide trang 24): Cho 3 biến nhị phân $BG$ (bệnh gan), $VD$ (vàng da), $TM$ (thiếu máu), giả sử $VD$ và $TM$ độc lập (và độc lập có điều kiện khi biết $BG$). Biết $P(BG) = 10^{-7}$, $P(VD) = 2^{-10}$, $P(VD\\mid BG) = 2^{-3}$, $P(TM) = 2^{-6}$, $P(TM\\mid BG) = 2^{-1}$. Xác suất người khám bị bệnh gan khi biết vừa vàng da vừa thiếu máu $P(BG \\mid VD, TM)$ bằng bao nhiêu?",
    options: [
      "$4.096 \\times 10^{-4}$ (tức $2^{12} \\times 10^{-7}$)",
      "$1.28 \\times 10^{-5}$ (tức $2^7 \\times 10^{-7}$)",
      "$10^{-7}$",
      "$2^{-4}$"
    ],
    correctAnswers: [0],
    explanation: "Áp dụng Bayes: $P(BG \\mid VD, TM) = \\frac{P(VD\\mid BG) P(TM\\mid BG) P(BG)}{P(VD, TM)} = \\frac{2^{-3}\\cdot 2^{-1}\\cdot 10^{-7}}{2^{-10}\\cdot 2^{-6}} = \\frac{2^{-4}\\cdot 10^{-7}}{2^{-16}} = 2^{12}\\cdot 10^{-7} = 4096 \\times 10^{-7} = 4.096 \\times 10^{-4}$. Đáp án [[OPT:1]] là $P(BG \\mid VD)$ khi chưa có $TM$."
  },
  {
    id: "c3_030",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/c3_bayes_house.png",
    question: "Cho Mạng Bayes ví dụ ngôi nhà (slide trang 30–34): $O \\to L$, $O \\to D$, $B \\to D$, $D \\to H$. Biết $P(O)=0.6, P(B)=0.3, P(L\\mid O)=0.3, P(L\\mid \\neg O)=0.6, P(D\\mid O,B)=0.05, P(D\\mid O,\\neg B)=0.1, P(D\\mid \\neg O,B)=0.1, P(D\\mid \\neg O,\\neg B)=0.2, P(H\\mid D)=0.3, P(H\\mid \\neg D)=0.8$. Giá trị $P(H, \\neg L, D, \\neg O, B)$ bằng bao nhiêu?",
    options: [
      "$0.00144$",
      "$0.00216$",
      "$0.00360$",
      "$0.01440$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 34: $P(H, \\neg L, D, \\neg O, B) = P(H\\mid D)\\,P(\\neg L\\mid \\neg O)\\,P(D\\mid \\neg O, B)\\,P(\\neg O)\\,P(B) = 0.3 \\times (1-0.6) \\times 0.1 \\times (1-0.6) \\times 0.3 = 0.3 \\times 0.4 \\times 0.1 \\times 0.4 \\times 0.3 = 0.00144$."
  },
  {
    id: "c3_031",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c3_bayes_house.png",
    question: "Vẫn trên Mạng Bayes ngôi nhà (slide trang 30 & 59): $P(O)=0.6, P(D\\mid O,B)=0.05, P(D\\mid \\neg O, B)=0.1$. Thực hiện **suy diễn nhân quả** tính xác suất $P(D \\mid B)$ (xác suất chó bị buộc ngoài nếu biết chó bị ốm):",
    options: [
      "$0.07$",
      "$0.15$",
      "$0.05$",
      "$0.10$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 59: $P(D\\mid B) = P(D\\mid O, B)P(O) + P(D\\mid \\neg O, B)P(\\neg O) = 0.05 \\times 0.6 + 0.1 \\times 0.4 = 0.03 + 0.04 = 0.07$."
  },
  {
    id: "c3_032",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    image: "assets/c3_bayes_house.png",
    question: "Vẫn trên Mạng Bayes ngôi nhà (slide trang 61–63): Thực hiện **suy diễn chẩn đoán** để tính xác suất $P(\\neg B \\mid \\neg D)$ (xác suất chó không ốm nếu không thấy buộc ngoài), biết $P(B)=0.3, P(D\\mid B)=0.07$ và $P(D\\mid O,\\neg B)=0.1, P(D\\mid \\neg O,\\neg B)=0.2, P(O)=0.6$:",
    options: [
      "$\\approx 0.683$",
      "$0.860$",
      "$0.317$",
      "$0.700$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 63: Tính $P(\\neg D\\mid \\neg B) = P(\\neg D\\mid O, \\neg B)P(O) + P(\\neg D\\mid \\neg O, \\neg B)P(\\neg O) = 0.9\\times 0.6 + 0.8\\times 0.4 = 0.86$. Từ đó $P(\\neg D, \\neg B) = 0.86 \\times 0.7 = 0.602$. Còn $P(\\neg D, B) = (1 - 0.07) \\times 0.3 = 0.279$. Tổng $P(\\neg D) = 0.602 + 0.279 = 0.881$. Vậy $P(\\neg B\\mid \\neg D) = \\frac{0.602}{0.881} \\approx 0.683$."
  },
  {
    id: "c3_033",
    chapter: "3",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c3_bayes_bt1.png",
    question: "Xét Bài tập 1 (slide trang 65) với mạng $H \\to B \\leftarrow A$, $A \\to C$, $B \\to D$. Cho $P(H=T)=0.2$, $P(A=T)=0.5$; $P(B=T\\mid H=F,A=F)=0.7$, $P(B=T\\mid F,T)=0.2$, $P(B=T\\mid T,F)=0.1$, $P(B=T\\mid T,T)=0.5$; $P(C=T\\mid A=T)=0.5$, $P(C=T\\mid A=F)=0.3$; $P(D=T\\mid B=T)=0.3$, $P(D=T\\mid B=F)=0.5$. Những kết quả nào sau đây ĐÚNG?",
    options: [
      "Xác suất cả 5 biến cùng nhận giá trị $F$ là $P(\\neg H, \\neg A, \\neg B, \\neg C, \\neg D) = 0.042$",
      "$P(B = T) = 0.42$",
      "$P(H = T \\mid B = T) = \\frac{P(H=T, B=T)}{P(B=T)} = \\frac{0.06}{0.42} \\approx 0.143$",
      "$P(A = T \\mid B = T) = 0.50$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra: ([[OPT:0]]) $P(\\neg H)\\,P(\\neg A)\\,P(\\neg B\\mid \\neg H,\\neg A)\\,P(\\neg C\\mid \\neg A)\\,P(\\neg D\\mid \\neg B) = 0.8 \\times 0.5 \\times (1-0.7) \\times (1-0.3) \\times (1-0.5) = 0.8\\times 0.5\\times 0.3\\times 0.7\\times 0.5 = 0.042$. ([[OPT:1]]) $P(B=T) = 0.8\\cdot 0.5\\cdot 0.7 + 0.8\\cdot 0.5\\cdot 0.2 + 0.2\\cdot 0.5\\cdot 0.1 + 0.2\\cdot 0.5\\cdot 0.5 = 0.28 + 0.08 + 0.01 + 0.05 = 0.42$. ([[OPT:2]]) $P(H=T, B=T) = 0.01 + 0.05 = 0.06 \\implies P(H=T\\mid B=T) = 0.06/0.42 \\approx 0.143$. ([[OPT:3]]) Sai vì $P(A=T, B=T) = 0.08+0.05 = 0.13 \\implies P(A=T\\mid B=T) = 0.13/0.42 \\approx 0.310$."
  },
  {
    id: "c3_034",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/gen_c3_robot.png",
    question: "Chuyển hóa Bài tập 2 (slide trang 66–67 — Robot thám hiểm): $B$ (bụi), $M$ (mưa), $D$ (chập điện: $B\\to D, M\\to D$), $C$ (mờ camera: $B\\to C$), $H$ (hỏng: $D\\to H$). Biết $P(B)=0.3, P(M)=0.2$; $P(C\\mid B)=0.3, P(C\\mid \\neg B)=0.2$. Tính xác suất có bụi nếu biết camera bị mờ $P(B \\mid C)$:",
    options: [
      "$\\frac{0.09}{0.23} \\approx 0.3913$",
      "$0.3000$",
      "$0.0900$",
      "$\\frac{0.14}{0.23} \\approx 0.6087$"
    ],
    correctAnswers: [0],
    explanation: "$P(B, C) = P(C\\mid B)P(B) = 0.3 \\times 0.3 = 0.09$. $P(\\neg B, C) = P(C\\mid \\neg B)P(\\neg B) = 0.2 \\times 0.7 = 0.14$. Do đó $P(C) = 0.09 + 0.14 = 0.23$, và $P(B\\mid C) = \\frac{0.09}{0.23} \\approx 0.3913$. Đáp án [[OPT:3]] là $P(\\neg B\\mid C)$."
  },
  {
    id: "c3_035",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    image: "assets/gen_c3_robot.png",
    question: "Tiếp tục Bài tập 2 (slide trang 66–67 — Robot thám hiểm): Biết thêm $P(D\\mid B,M)=0.9$, $P(D\\mid \\neg B,M)=0.8$, $P(\\neg H\\mid D)=0.2$ (nên $P(H\\mid D)=0.8$) và $P(\\neg H\\mid \\neg D)=0.6$ (nên $P(H\\mid \\neg D)=0.4$). Xác suất đồng thời xảy ra 3 sự kiện: robot hỏng, mờ camera và trời mưa $P(H, C, M)$ bằng bao nhiêu?",
    options: [
      "$0.03384$",
      "$0.01692$",
      "$0.04800$",
      "$0.06768$"
    ],
    correctAnswers: [0],
    explanation: "Ta phải lấy tổng biên trên hai biến ẩn $B$ và $D$: $P(H, C, M) = P(M) \\sum_{b\\in\\{T,F\\}} P(b)\\, P(C\\mid b) \\sum_{d\\in\\{T,F\\}} P(d\\mid b, M)\\, P(H\\mid d)$. Với $b=T$: $\\sum_d = 0.9\\cdot 0.8 + 0.1\\cdot 0.4 = 0.76$, đóng góp $0.3\\times 0.3\\times 0.76 = 0.0684$. Với $b=F$: $\\sum_d = 0.8\\cdot 0.8 + 0.2\\cdot 0.4 = 0.72$, đóng góp $0.7\\times 0.2\\times 0.72 = 0.1008$. Tổng trong ngoặc là $0.1692$, nhân $P(M)=0.2$ thu được $0.03384$."
  },
  {
    id: "c3_036",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Trong bài toán lấy mẫu (slide trang 71–72), một sinh viên tạo $N = 1000$ mẫu từ Mạng Bayes, thu được $N_c = 120$ mẫu thỏa mãn bằng chứng $(T=\\text{true}, S=\\text{false})$, và trong $120$ mẫu đó có $N_s = 42$ mẫu thỏa mãn thêm $R=\\text{true}$. Giá trị ước lượng của $P(R=\\text{true} \\mid T=\\text{true}, S=\\text{false})$ là bao nhiêu?",
    options: [
      "$0.35$ (tức $\\frac{42}{120}$)",
      "$0.042$ (tức $\\frac{42}{1000}$)",
      "$0.12$ (tức $\\frac{120}{1000}$)",
      "$0.65$"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 71–72: $P(E_1 \\mid E_2) \\approx \\frac{N_s}{N_c} = \\frac{42}{120} = 0.35$. Phương án [[OPT:1]] nhầm với xác suất đồng thời $P(R, T, \\neg S) \\approx \\frac{42}{1000}$."
  },
  {
    id: "c3_037",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    image: "assets/gen_c3_smoking.png",
    question: "Chuyển hóa Câu 3b — Đề mẫu D23 (Đề 1): Khoảng $30\\%$ nam giới hút thuốc ($H$). Người hút thuốc bị ung thư phổi ($U$) với xác suất $25\\%$, người không hút là $2\\%$. Nếu bị ung thư, $90\\%$ ho ra máu ($M$) và $80\\%$ đau tức ngực ($D$); nếu không ung thư, tỷ lệ này là $5\\%$ và $10\\%$. Tính xác suất gặp một bệnh nhân hút thuốc, ho ra máu, KHÔNG đau tức ngực và KHÔNG bị ung thư ($P(H, M, \\neg D, \\neg U)$):",
    options: [
      "$0.010125$",
      "$0.003375$",
      "$0.011250$",
      "$0.090000$"
    ],
    correctAnswers: [0],
    explanation: "Áp dụng công thức tích Mạng Bayes ($H \\to U$, $U \\to M$, $U \\to D$): $P(H, \\neg U, M, \\neg D) = P(H)\\, P(\\neg U\\mid H)\\, P(M\\mid \\neg U)\\, P(\\neg D\\mid \\neg U) = 0.3 \\times (1 - 0.25) \\times 0.05 \\times (1 - 0.1) = 0.3 \\times 0.75 \\times 0.05 \\times 0.9 = 0.010125$."
  },
  {
    id: "c3_038",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/gen_c3_smoking.png",
    question: "Tiếp tục Câu 3c — Đề mẫu D23 (Đề 1): Với các thông số ở câu trên ($P(H)=0.3, P(U\\mid H)=0.25, P(U\\mid \\neg H)=0.02, P(M\\mid U)=0.9, P(M\\mid \\neg U)=0.05$), một bệnh nhân đến khám với triệu chứng **ho ra máu ($M$)**. Xác suất người này thực sự bị ung thư phổi $P(U \\mid M)$ gần nhất với giá trị nào?",
    options: [
      "$\\approx 0.6375$ (với $P(U) = 0.089$)",
      "$0.9000$",
      "$0.0890$",
      "$\\approx 0.3625$"
    ],
    correctAnswers: [0],
    explanation: "Bước 1: Tính xác suất biên $P(U) = P(U\\mid H)P(H) + P(U\\mid \\neg H)P(\\neg H) = 0.25\\times 0.3 + 0.02\\times 0.7 = 0.075 + 0.014 = 0.089$. Bước 2: Dùng Bayes: $P(U, M) = 0.9 \\times 0.089 = 0.0801$; $P(\\neg U, M) = 0.05 \\times (1 - 0.089) = 0.04555$. Tổng $P(M) = 0.12565$. Vậy $P(U\\mid M) = \\frac{0.0801}{0.12565} \\approx 0.6375$."
  },
  {
    id: "c3_039",
    chapter: "3",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 3 — Đề mẫu D23 (Đề 2): Nhân tài thực sự ($N$) chiếm $10\\%$ ứng viên. $90\\%$ nhân tài tốt nghiệp giỏi ($G$), $70\\%$ có kinh nghiệm thực tập ($K$), $80\\%$ đạt IQ cao ($I$). Ở nhóm không phải nhân tài ($\neg N$), các tỷ lệ tương ứng là $30\\%, 10\\%, 20\\%$. Những kết quả tính toán nào sau đây ĐÚNG?",
    options: [
      "Xác suất gặp ứng viên là nhân tài, tốt nghiệp giỏi, IQ cao nhưng KHÔNG có kinh nghiệm thực tập $P(N, G, I, \\neg K) = 0.0216$",
      "Xác suất một ứng viên bất kỳ tốt nghiệp loại giỏi là $P(G) = 0.36$",
      "Xác suất một ứng viên có hồ sơ tốt nghiệp giỏi thực sự là nhân tài là $P(N \\mid G) = 0.25$",
      "$P(N \\mid G) = 0.90$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "([[OPT:0]]) $P(N, G, I, \\neg K) = 0.1 \\times 0.9 \\times 0.8 \\times (1 - 0.7) = 0.0216$. ([[OPT:1]]) $P(G) = 0.9\\times 0.1 + 0.3\\times 0.9 = 0.09 + 0.27 = 0.36$. ([[OPT:2]]) $P(N\\mid G) = \\frac{0.09}{0.36} = 0.25$ (25%). Phương án [[OPT:3]] nhầm $P(N\\mid G)$ với $P(G\\mid N)$."
  },
  {
    id: "c3_040",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 3 — Đề thi D23 (Đề 1): Virus $V$ xuất hiện ở $20\\%$ máy tính. Khi nhiễm $V$: mất file $F$ ($0.85$), chạy chậm $C$ ($0.7$), tự khởi động lại $R$ ($0.6$). Khi không nhiễm: $F (0.1), C (0.2), R (0.05)$. Tính $P(V, F, C, \\neg R)$ và $P(V \\mid C)$:",
    options: [
      "$P(V, F, C, \\neg R) = 0.0476$ và $P(V \\mid C) = \\frac{0.14}{0.30} \\approx 0.4667$",
      "$P(V, F, C, \\neg R) = 0.0714$ và $P(V \\mid C) = 0.7000$",
      "$P(V, F, C, \\neg R) = 0.0476$ và $P(V \\mid C) = 0.1400$",
      "$P(V, F, C, \\neg R) = 0.0016$ và $P(V \\mid C) = 0.5333$"
    ],
    correctAnswers: [0],
    explanation: "$P(V, F, C, \\neg R) = 0.2 \\times 0.85 \\times 0.7 \\times (1-0.6) = 0.0476$. Tiếp theo, $P(C) = 0.7\\times 0.2 + 0.2\\times 0.8 = 0.14 + 0.16 = 0.30 \\implies P(V\\mid C) = \\frac{0.14}{0.30} = \\frac{7}{15} \\approx 0.4667$."
  },
  {
    id: "c3_041",
    chapter: "3",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/gen_c3_d23_d2.png",
    question: "Chuyển hóa Câu 3 — Đề thi D23 (Đề 2): Mạng Bayes 5 biến $H\\to B\\leftarrow A$, $A\\to C$, $B\\to D$ nhận giá trị $\\{T, F\\}$. Biết $P(H=T)=0.3$, $P(A=F)=0.4$ (tức $P(A=T)=0.6$); $P(B=T\\mid H=T,A=T)=0.9$, $P(B=F\\mid T,F)=0.6$, $P(B=T\\mid F,T)=0.4$, $P(B=F\\mid F,F)=0.1$; $P(C=T\\mid A=T)=0.7$, $P(C=F\\mid A=F)=0.2$; $P(D=T\\mid B=T)=0.8$, $P(D=F\\mid B=F)=0.3$. Những giá trị nào sau đây ĐÚNG?",
    options: [
      "Xác suất cả 5 biến cùng nhận giá trị $F$ là $0.00168$",
      "Xác suất $P(C = T) = 0.74$",
      "Xác suất $P(A = F \\mid C = T) = \\frac{0.32}{0.74} \\approx 0.4324$",
      "Xác suất $P(B = T \\mid F, F) = 0.1$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Đọc kỹ đề bài (rất hay gài bẫy đảo giữa $T$ và $F$!): $P(H=F)=0.7$, $P(A=F)=0.4$, $P(B=F\\mid F,F)=0.1$ (tức $P(B=T\\mid F,F)=0.9$, nên [[OPT:3]] sai!), $P(C=F\\mid A=F)=0.2$ (nên $P(C=T\\mid A=F)=0.8$), $P(D=F\\mid B=F)=0.3$. Suy ra $P(F,F,F,F,F) = 0.7\\times 0.4\\times 0.1\\times 0.2\\times 0.3 = 0.00168$. Và $P(C=T) = 0.7\\times 0.6 + 0.8\\times 0.4 = 0.42 + 0.32 = 0.74 \\implies P(A=F\\mid C=T) = \\frac{0.32}{0.74} \\approx 0.4324$."
  },
  {
    id: "c3_042",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 3 — Đề thi D23 (Đề 3): Xác suất hỏa hoạn $C$ là $0.1$. Khi có $C$: khói $K (0.9)$, nhiệt độ cao $N (0.8)$, chuông báo cháy $B (0.95)$. Khi $\\neg C$: $K (0.2), N (0.1), B (0.05)$. Tính $P(C, K, N, \\neg B)$ và $P(C \\mid B)$:",
    options: [
      "$P(C, K, N, \\neg B) = 0.0036$ và $P(C \\mid B) = \\frac{0.095}{0.14} \\approx 0.6786$",
      "$P(C, K, N, \\neg B) = 0.0684$ và $P(C \\mid B) = 0.9500$",
      "$P(C, K, N, \\neg B) = 0.0036$ và $P(C \\mid B) = 0.0950$",
      "$P(C, K, N, \\neg B) = 0.0360$ và $P(C \\mid B) = 0.3214$"
    ],
    correctAnswers: [0],
    explanation: "$P(C, K, N, \\neg B) = 0.1 \\times 0.9 \\times 0.8 \\times (1 - 0.95) = 0.0036$. Với $P(B) = 0.95\\times 0.1 + 0.05\\times 0.9 = 0.095 + 0.045 = 0.14 \\implies P(C\\mid B) = \\frac{0.095}{0.14} \\approx 0.6786$."
  },
  {
    id: "c3_043",
    chapter: "3",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/gen_c3_power.png",
    question: "Chuyển hóa Câu 3 — Đề thi D23 (Đề 4): Hệ thống điện gồm 5 biến: Sét đánh $L$ ($P(L)=0.3$), Quá tải $Q$ ($P(Q)=0.4$), Mất điện $M$ ($L, Q \\to M$), Thiết bị cháy $C$ ($Q \\to C$), Đèn tắt $D$ ($M \\to D$). Biết $P(M\\mid L,\\neg Q)=0.8$, $P(C\\mid Q)=0.7, P(C\\mid \\neg Q)=0.1$, $P(D\\mid \\neg M)=0.05$. Những kết quả nào sau đây ĐÚNG?",
    options: [
      "Xác suất đồng thời có sét, không quá tải, không mất điện, thiết bị cháy và đèn tắt $P(L, \\neg Q, \\neg M, C, D) = 0.00018$",
      "Xác suất thiết bị bị cháy là $P(C) = 0.34$",
      "Biết thiết bị đã bị cháy, xác suất hệ thống KHÔNG bị quá tải là $P(\\neg Q \\mid C) = \\frac{0.06}{0.34} \\approx 0.1765$",
      "Xác suất đồng thời $P(L, \\neg Q, \\neg M, C, D) = 0.0018$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "$P(L, \\neg Q, \\neg M, C, D) = P(L)\\,P(\\neg Q)\\,P(\\neg M\\mid L,\\neg Q)\\,P(C\\mid \\neg Q)\\,P(D\\mid \\neg M) = 0.3 \\times 0.6 \\times (1-0.8) \\times 0.1 \\times 0.05 = 0.3 \\times 0.6 \\times 0.2 \\times 0.1 \\times 0.05 = 0.00018$. Tiếp theo $P(C) = 0.7\\times 0.4 + 0.1\\times 0.6 = 0.28 + 0.06 = 0.34 \\implies P(\\neg Q\\mid C) = \\frac{0.06}{0.34} \\approx 0.1765$."
  },
  {
    id: "c3_044",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/gen_c3_cyber.png",
    question: "Chuyển hóa Câu 3 — Đề thi D23 (Đề 5): Hệ thống an ninh mạng với chuỗi phụ thuộc $P \\to A$, $A \\to L$, $A \\to R$ ($P$: email lừa đảo, $A$: phát cảnh báo, $L$: rò rỉ dữ liệu, $R$: tự khởi động lại). Biết $P(P)=0.2$, $P(A\\mid P)=0.7, P(A\\mid \\neg P)=0.05$, $P(L\\mid A)=0.5, P(L\\mid \\neg A)=0.02$, $P(R\\mid A)=0.8$. Tính $P(P, A, L, \\neg R)$ và $P(A \\mid L)$:",
    options: [
      "$P(P, A, L, \\neg R) = 0.014$ và $P(A \\mid L) = \\frac{0.09}{0.1064} \\approx 0.8459$",
      "$P(P, A, L, \\neg R) = 0.056$ và $P(A \\mid L) = 0.5000$",
      "$P(P, A, L, \\neg R) = 0.014$ và $P(A \\mid L) = 0.1800$",
      "$P(P, A, L, \\neg R) = 0.028$ và $P(A \\mid L) = 0.1541$"
    ],
    correctAnswers: [0],
    explanation: "$P(P, A, L, \\neg R) = 0.2 \\times 0.7 \\times 0.5 \\times (1-0.8) = 0.014$. Để tính $P(A\\mid L)$: trước hết $P(A) = 0.7\\times 0.2 + 0.05\\times 0.8 = 0.18$. Sau đó $P(L) = 0.5\\times 0.18 + 0.02\\times 0.82 = 0.09 + 0.0164 = 0.1064$. Vậy $P(A\\mid L) = \\frac{0.09}{0.1064} \\approx 0.8459$."
  },
  {
    id: "c3_045",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/gen_c3_ac.png",
    question: "Chuyển hóa Câu 3 — Đề thi D23 (Đề 6): Hệ thống điều hòa gồm 4 biến: Bộ lọc bẩn $F$ ($P(F)=0.04$), Nhiệt độ cài sai $S$ ($P(S)=0.18$), Làm lạnh kém $L$ ($F, S \\to L$), Hệ thống hỏng $H$ ($S \\to H$). Biết $P(H\\mid S)=0.55, P(H\\mid \\neg S)=0.17$, và $P(L\\mid \\neg F, S)=0.72$. Tính $P(S \\mid H)$ và $P(S, L, \\neg F, H)$:",
    options: [
      "$P(S \\mid H) \\approx 0.4153$ và $P(S, L, \\neg F, H) \\approx 0.06843$",
      "$P(S \\mid H) = 0.5500$ và $P(S, L, \\neg F, H) = 0.00285$",
      "$P(S \\mid H) \\approx 0.2384$ và $P(S, L, \\neg F, H) = 0.07128$",
      "$P(S \\mid H) \\approx 0.5847$ và $P(S, L, \\neg F, H) = 0.09900$"
    ],
    correctAnswers: [0],
    explanation: "$P(H) = 0.55\\times 0.18 + 0.17\\times 0.82 = 0.099 + 0.1394 = 0.2384 \\implies P(S\\mid H) = \\frac{0.099}{0.2384} \\approx 0.4153$. Và $P(S, L, \\neg F, H) = P(S)\\,P(\\neg F)\\,P(L\\mid \\neg F, S)\\,P(H\\mid S) = 0.18 \\times (1-0.04) \\times 0.72 \\times 0.55 = 0.0684288 \\approx 0.06843$."
  },
  {
    id: "c3_046",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Chuyển hóa Bài tập 1 (slide trang 43): Ba triệu chứng sốt ($S$), ho ($H$), đau đầu ($Đ$) cùng do một loại bệnh ($B$) gây ra. Biết $P(B)=0.1$, $P(H\\mid B)=0.8, P(H\\mid \\neg B)=0.1$, $P(S\\mid B)=0.9, P(S\\mid \\neg B)=0.05$, $P(Đ\\mid B)=0.8, P(Đ\\mid \\neg B)=0.25$. Một người bị sốt ($S$), ho ($H$) nhưng không đau đầu ($\\neg Đ$) và không bị bệnh ($\\neg B$). Xác suất đồng thời của trường hợp này là bao nhiêu?",
    options: [
      "$0.003375$",
      "$0.012960$",
      "$0.001125$",
      "$0.030375$"
    ],
    correctAnswers: [0],
    explanation: "Mạng Bayes có cấu trúc $B\\to S$, $B\\to H$, $B\\to Đ$. Do các triệu chứng độc lập có điều kiện khi biết $B$: $P(\\neg B, S, H, \\neg Đ) = P(\\neg B)\\, P(S\\mid \\neg B)\\, P(H\\mid \\neg B)\\, P(\\neg Đ\\mid \\neg B) = 0.9 \\times 0.05 \\times 0.1 \\times (1 - 0.25) = 0.9 \\times 0.05 \\times 0.1 \\times 0.75 = 0.003375$."
  },
  {
    id: "c3_047",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/gen_c3_printer.png",
    question: "Chuyển hóa Câu 3.6 (Ngân hàng TTNT — Hệ thống máy in): $G$ (giấy lỗi, $P(G)=0.001$), $C$ (chỉnh máy đúng, $P(C)=0.8$, tức chỉnh sai $P(\\neg C)=0.2$). Kẹt giấy $K$ phụ thuộc $C$: $P(K\\mid \\neg C)=0.5, P(K\\mid C)=0.2$. Máy hỏng $H$ phụ thuộc $K$: $P(H\\mid K)=0.8, P(H\\mid \\neg K)=0.3$. In lệch $L$ phụ thuộc $G, C$. Tính xác suất đồng thời xảy ra kẹt giấy, giấy không lỗi và máy hỏng $P(K, \\neg G, H)$:",
    options: [
      "$0.207792$ (tức $0.999 \\times 0.26 \\times 0.8$)",
      "$0.208000$",
      "$0.128000$",
      "$0.077920$"
    ],
    correctAnswers: [0],
    explanation: "Vì $G$ độc lập với $C, K, H$, ta có $P(K, \\neg G, H) = P(\\neg G) \\cdot P(K, H) = P(\\neg G) \\cdot P(H\\mid K) \\cdot [P(K\\mid C)P(C) + P(K\\mid \\neg C)P(\\neg C)]$. Thay số: $P(\\neg G) = 1 - 0.001 = 0.999$; $P(K) = 0.2\\times 0.8 + 0.5\\times 0.2 = 0.16 + 0.10 = 0.26$; $P(H\\mid K) = 0.8$. Vậy $P(K, \\neg G, H) = 0.999 \\times 0.26 \\times 0.8 = 0.207792$."
  },
  {
    id: "c3_048",
    chapter: "3",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    image: "assets/gen_c3_veggie.png",
    question: "Chuyển hóa Bài tập 2 (slide trang 44 — Rau sống & Bệnh đường ruột): $60\\%$ dân số ăn rau sống ($R$). $40\\%$ người ăn rau sống bị bệnh ($B$) và $10\\%$ người không ăn bị bệnh. Nếu bị bệnh $B$: đau bụng $Đ (0.8)$, chán ăn $C (0.7)$; nếu không bị bệnh: $Đ (0.1), C (0.2)$. Những kết quả nào sau đây ĐÚNG?",
    options: [
      "Cấu trúc Mạng Bayes là $R \\to B$, $B \\to Đ$, $B \\to C$",
      "Xác suất một người bị bệnh đường ruột là $P(B) = 0.28$",
      "Xác suất một người bị đau bụng là $P(Đ) = 0.296$, suy ra $P(B \\mid Đ) = \\frac{0.224}{0.296} \\approx 0.7568$",
      "Xác suất một người vừa ăn rau sống vừa đau bụng nhưng không bị bệnh là $0.6 \\times 0.6 \\times 0.1 = 0.36$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "([[OPT:0]]) $R$ ảnh hưởng $B$, $B$ gây ra $Đ$ và $C$. ([[OPT:1]]) $P(B) = 0.4\\times 0.6 + 0.1\\times 0.4 = 0.24 + 0.04 = 0.28$. ([[OPT:2]]) $P(Đ) = 0.8\\times 0.28 + 0.1\\times 0.72 = 0.224 + 0.072 = 0.296 \\implies P(B\\mid Đ) = \\frac{0.224}{0.296} \\approx 0.7568$. ([[OPT:3]]) Sai vì $0.6 \\times 0.6 \\times 0.1 = 0.036$, không phải $0.36$."
  },
  {
    id: "c3_049",
    chapter: "3",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/gen_c3_veggie.png",
    question: "Vẫn trên Bài tập 2 (slide trang 44 — Rau sống $R \\to B$, $B \\to Đ$, $B \\to C$): Biết $P(R)=0.6, P(B\\mid R)=0.4, P(Đ\\mid B)=0.8, P(C\\mid B)=0.7$. Hãy tính xác suất đồng thời một người ăn rau sống, bị bệnh, bị đau bụng và KHÔNG chán ăn $P(R, B, Đ, \\neg C)$:",
    options: [
      "$0.0576$",
      "$0.1344$",
      "$0.0960$",
      "$0.0144$"
    ],
    correctAnswers: [0],
    explanation: "$P(R, B, Đ, \\neg C) = P(R)\\,P(B\\mid R)\\,P(Đ\\mid B)\\,P(\\neg C\\mid B) = 0.6 \\times 0.4 \\times 0.8 \\times (1 - 0.7) = 0.6 \\times 0.4 \\times 0.8 \\times 0.3 = 0.0576$."
  },
  {
    id: "c3_050",
    chapter: "3",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    image: "assets/gen_c3_dsep6.png",
    question: "Xét mạng Bayes gồm 6 nút: $A \\to C$, $B \\to C$, $C \\to D$, $C \\to E$, $D \\to F$, $E \\to F$ (lưu ý tồn tại vòng vô hướng $C-D-F-E-C$). Áp dụng quy tắc **d-phân cách**, những cặp khẳng định nào sau đây là ĐÚNG?",
    options: [
      "Mạng này KHÔNG phải là Polytree vì giữa $C$ và $F$ có hai đường đi phân biệt ($C\\to D\\to F$ và $C\\to E\\to F$)",
      "Khi biết $C$ (tức $E = \\{C\\}$), hai nút $D$ và $E$ độc lập có điều kiện với nhau",
      "Khi biết CẢ $C$ và $F$ (tức $E = \\{C, F\\}$), $D$ và $E$ trở nên **phụ thuộc** (d-kết nối qua nút xung đột $F$: $D\\to F\\leftarrow E$)",
      "Khi chưa biết nút nào ($E = \\emptyset$), $A$ và $B$ phụ thuộc nhau"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra: ([[OPT:0]]) đúng định nghĩa Polytree; ([[OPT:1]]) giữa $D$ và $E$ có đường $D\\leftarrow C\\to E$ (bị phong tỏa bởi $C \\in E$) và đường $D\\to F\\leftarrow E$ (bị phong tỏa bởi nút xung đột $F \\notin E$), nên $D \\perp E \\mid C$; ([[OPT:2]]) khi biết thêm $F$, nút xung đột $F$ mở đường $D\\to F\\leftarrow E$ nên $D$ và $E$ phụ thuộc; ([[OPT:3]]) SAI vì $C$ (và hậu duệ $D, E, F$) đều chưa biết nên $A$ và $B$ độc lập không điều kiện."
  }
];
