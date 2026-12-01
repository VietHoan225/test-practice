window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.chuong4 = [
  {
    id: "c4_001",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo định nghĩa Học máy trong bài giảng Chương 4 (Tom Mitchell / slide trang 9–10), bộ ba $(T, P, E)$ trong một bài toán học máy lần lượt là gì?",
    options: [
      "$T$: Nhiệm vụ (Task), $P$: Độ đo hiệu năng (Performance), $E$: Kinh nghiệm / Dữ liệu quá khứ (Experience)",
      "$T$: Tập kiểm tra (Test), $P$: Xác suất tiên nghiệm (Prior), $E$: Entropy",
      "$T$: Cây quyết định (Tree), $P$: Cắt tỉa (Pruning), $E$: Khoảng cách Euclid",
      "$T$: Thời gian huấn luyện, $P$: Tham số mô hình, $E$: Số epoch"
    ],
    correctAnswers: [0],
    explanation: "Slide `4_Machine Learning` trang 9–10 minh họa qua bài toán nhận dạng chữ và dịch máy với $T$ (Task — nhiệm vụ cần thực hiện), $P$ (Performance — thước đo đánh giá kết quả), $E$ (Experience — kinh nghiệm/dữ liệu huấn luyện)."
  },
  {
    id: "c4_002",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo slide trang 16–21, những cặp phân loại dạng Học máy và bài toán tiêu biểu nào sau đây là ĐÚNG?",
    options: [
      "**Học có giám sát (Supervised learning)**: dữ liệu huấn luyện có kèm nhãn/giá trị đầu ra, gồm **Phân loại** (đầu ra rời rạc) và **Hồi quy** (đầu ra liên tục)",
      "**Học không giám sát (Unsupervised learning)**: dữ liệu không có nhãn đầu ra, gồm **Phân cụm (Clustering)** và **Học luật kết hợp (Association)**",
      "**Học bán giám sát (Semi-supervised learning)**: chỉ một phần tập dữ liệu huấn luyện được gán nhãn đầu ra",
      "**Học tăng cường (Reinforcement learning)**: luôn yêu cầu bộ dữ liệu có sẵn đầy đủ nhãn phân loại cho mọi trạng thái"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 16–21: Học có giám sát gồm Phân loại (rời rạc) và Hồi quy (liên tục); Học không giám sát gồm Luật kết hợp và Phân cụm; Học bán giám sát chỉ có một phần dữ liệu có nhãn. Phương án [[OPT:3]] sai vì Học tăng cường không có cặp đầu vào/ra trực tiếp mà học qua giá trị thưởng (reward) cho chuỗi hành động."
  },
  {
    id: "c4_003",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Sự khác nhau cốt lõi giữa bài toán **Phân loại (Classification)** và bài toán **Hồi quy (Regression)** trong Học có giám sát là gì?",
    options: [
      "Phân loại dự đoán giá trị đích **rời rạc** (nhãn lớp), còn Hồi quy dự đoán giá trị đích **liên tục** (số thực)",
      "Phân loại là học không giám sát, còn Hồi quy là học có giám sát",
      "Phân loại chỉ dùng cho ảnh, còn Hồi quy chỉ dùng cho văn bản",
      "Hồi quy không cần tập dữ liệu huấn luyện"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 17–18: Phân loại có giá trị đích rời rạc (ví dụ: thư rác / bình thường), Hồi quy có giá trị đích liên tục (ví dụ: dự đoán giá xe, giá vàng, chứng khoán)."
  },
  {
    id: "c4_004",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    image: "assets/c4_playtennis_tree.png",
    question: "Trong biểu diễn của **Cây quyết định (Decision Tree)**, mỗi nút trong, mỗi nhánh và mỗi nút lá lần lượt đại diện cho thành phần nào?",
    options: [
      "Nút trong: thuộc tính cần kiểm tra; Nhánh: một giá trị có thể của thuộc tính đó; Nút lá: nhãn phân lớp kết quả",
      "Nút trong: nhãn phân lớp; Nhánh: xác suất điều kiện; Nút lá: thuộc tính gốc",
      "Nút trong: khoảng cách Euclid; Nhánh: trọng số $w_i$; Nút lá: giá trị Entropy",
      "Nút trong: mẫu dữ liệu; Nhánh: quy tắc Bayes; Nút lá: tập kiểm tra"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 28: Trên cây quyết định, mỗi nút trong kiểm tra giá trị của một thuộc tính, mỗi nhánh ứng với một giá trị của thuộc tính đó, và mỗi nút lá biểu diễn một nhãn phân lớp. Ngoài ra, một cây quyết định có thể biểu diễn tương đương thành tập các luật IF-THEN (tuyển của các hội)."
  },
  {
    id: "c4_005",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Những đặc điểm nào sau đây mô tả đúng chiến lược xây dựng cây quyết định của thuật toán **ID3**?",
    options: [
      "Tìm kiếm tham lam (greedy search) theo chiến lược từ trên xuống (top-down), bắt đầu từ nút gốc chứa toàn bộ dữ liệu",
      "Tại mỗi nút, chọn thuộc tính chưa dùng ở nút tổ tiên có **Độ tăng thông tin (Information Gain - IG)** lớn nhất",
      "Mỗi thuộc tính chỉ được phép xuất hiện tối đa 1 lần trên bất kỳ đường đi nào từ gốc tới lá",
      "Tự động quay lui (backtracking) để thử lại mọi cây có thể nhằm tìm cây tối ưu toàn cục"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 31–33 & 43: ID3 tìm kiếm tham lam top-down (không quay lui, nên [[OPT:3]] sai), tại mỗi nút chọn thuộc tính có IG lớn nhất chưa xuất hiện ở tổ tiên, nên mỗi thuộc tính xuất hiện tối đa 1 lần trên một đường đi từ gốc đến lá."
  },
  {
    id: "c4_006",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Theo thuật toán ID3 (slide trang 32), hai điều kiện dừng đệ quy tại một nút hiện thời là gì?",
    options: [
      "Tất cả các ví dụ tại nút hiện thời có cùng một nhãn phân loại (khi đó Entropy $= 0$), HOẶC tất cả các thuộc tính đã được sử dụng hết ở các nút phía trên (khi đó lấy nhãn theo đa số)",
      "Độ sâu của cây đạt đúng bằng $2$, HOẶC chỉ còn lại $2$ mẫu dữ liệu",
      "Giá trị Information Gain lớn hơn $1$, HOẶC Entropy bằng $1$",
      "Số nút lá bằng tổng số thuộc tính của bảng dữ liệu"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 32 nêu đúng 2 điều kiện dừng: (1) Tất cả ví dụ tại nút hiện thời có cùng nhãn phân loại, hoặc (2) Tất cả thuộc tính đã được sử dụng ở các nút phía trên — lúc này nhãn nút lá lấy theo đa số nhãn của các ví dụ tại nút đó."
  },
  {
    id: "c4_007",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Với tập dữ liệu $S$ gồm $C$ phân lớp (tỉ lệ mẫu thuộc lớp $i$ là $p_i$), công thức tính **Entropy** của $S$ là gì?",
    options: [
      "$\\text{Entropy}(S) = \\sum_{i=1}^{C} -p_i \\log_2 p_i$",
      "$\\text{Entropy}(S) = \\sum_{i=1}^{C} p_i \\log_2 p_i$",
      "$\\text{Entropy}(S) = 1 - \\sum_{i=1}^{C} p_i$",
      "$\\text{Entropy}(S) = \\prod_{i=1}^{C} (-p_i \\log_2 p_i)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 35: $\\text{Entropy}(S) = \\sum_{i=1}^C -p_i \\log_2 p_i$ (quy ước $0 \\log_2 0 = 0$). Với 2 lớp, $\\text{Entropy}(S) \\in [0, 1]$: bằng $0$ khi tập hoàn toàn thuần nhất (một lớp), bằng $1$ khi hai lớp cân bằng $50\\%-50\\%$."
  },
  {
    id: "c4_008",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Với bài toán phân loại nhị phân (2 nhãn $+$ và $-$), giá trị $\\text{Entropy}(S)$ đạt giá trị cực tiểu ($0$) và cực đại ($1$) lần lượt khi nào?",
    options: [
      "$\\text{Entropy}(S) = 0$ khi tất cả các mẫu cùng thuộc một lớp; $\\text{Entropy}(S) = 1$ khi số mẫu thuộc hai lớp bằng nhau ($p_+ = p_- = 0.5$)",
      "$\\text{Entropy}(S) = 1$ khi tất cả các mẫu cùng thuộc một lớp; $\\text{Entropy}(S) = 0$ khi hai lớp bằng nhau",
      "$\\text{Entropy}(S) = 0$ khi hai lớp bằng nhau; $\\text{Entropy}(S)$ có thể âm khi một lớp ít hơn",
      "$\\text{Entropy}(S)$ luôn bằng $0.5$ với mọi tập dữ liệu"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 36: Entropy đo mức độ hỗn tạp/không đồng nhất. Khi tất cả mẫu cùng một lớp (thuần khiết), mức hỗn tạp bằng $0$. Khi $p_+ = p_- = 0.5$, mức hỗn tạp cao nhất: $-0.5\\log_2(0.5) - 0.5\\log_2(0.5) = 1$."
  },
  {
    id: "c4_009",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Công thức tính **Độ tăng thông tin (Information Gain - IG)** của thuộc tính $A$ đối với tập mẫu $S$ trong thuật toán ID3 là gì?",
    options: [
      "$IG(S, A) = \\text{Entropy}(S) - \\sum_{v \\in \\text{Values}(A)} \\frac{|S_v|}{|S|} \\text{Entropy}(S_v)$",
      "$IG(S, A) = \\text{Entropy}(S) + \\sum_{v \\in \\text{Values}(A)} \\frac{|S_v|}{|S|} \\text{Entropy}(S_v)$",
      "$IG(S, A) = \\sum_{v \\in \\text{Values}(A)} \\frac{|S|}{|S_v|} \\text{Entropy}(S_v)$",
      "$IG(S, A) = \\text{Entropy}(S) - \\max_{v \\in \\text{Values}(A)} \\text{Entropy}(S_v)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 37: $IG(S, A)$ đo mức độ giảm của Entropy sau khi phân chia tập $S$ theo các giá trị $v$ của thuộc tính $A$: lấy $\\text{Entropy}(S)$ trừ đi trung bình có trọng số $\\frac{|S_v|}{|S|}$ của các $\\text{Entropy}(S_v)$."
  },
  {
    id: "c4_010",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Về hiện tượng **Quá vừa dữ liệu (Overfitting)** trong Học máy (slide trang 44–47), những phát biểu nào sau đây ĐÚNG?",
    options: [
      "Mô hình đạt độ chính xác rất cao (lỗi huấn luyện rất nhỏ) trên tập huấn luyện nhưng lại dự đoán kém (lỗi kiểm tra cao) trên tập dữ liệu kiểm tra mới",
      "Trong cây quyết định, một cách chống overfitting phổ biến là **tỉa cây (pruning)** dựa trên tập dữ liệu kiểm tra (validation/test): bỏ các cây con nếu việc loại bỏ giúp cải thiện độ chính xác trên tập kiểm tra",
      "Thuật toán ID3 có khuynh hướng thiên vị (inductive bias) chọn các cây đơn giản, ít nút, đưa thuộc tính có IG lớn lên gần gốc",
      "Overfitting xảy ra khi cây quá nông và lỗi trên tập huấn luyện lẫn tập kiểm tra đều rất cao"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 43–47: ([[OPT:0]]) đúng định nghĩa Overfitting; ([[OPT:1]]) đúng cơ chế tỉa cây trên tập kiểm tra; ([[OPT:2]]) đúng khuynh hướng của ID3. Còn ([[OPT:3]]) mô tả hiện tượng **Underfitting** (chưa học đủ), không phải Overfitting."
  },
  {
    id: "c4_011",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Thuật toán **C4.5** cải tiến thuật toán ID3 ở những điểm nào được trình bày trong slide trang 48–51?",
    options: [
      "Xử lý thuộc tính có giá trị **liên tục** bằng cách tìm ngưỡng chia $c$ (trung bình hai mẫu kề nhau khác nhãn sau khi sắp xếp) đem lại $IG$ lớn nhất",
      "Sử dụng độ đo **Gain Ratio** ($\\frac{\\text{InformationGain}(S, A)}{\\text{SplitInformation}(S, A)}$) để khắc phục nhược điểm của $IG$ là thiên vị thuộc tính có nhiều giá trị",
      "Thực hiện tỉa từng **luật (rule post-pruning)**: biến cây thành các luật và bỏ bớt điều kiện thành phần nếu độ chính xác trên tập kiểm tra tăng lên",
      "Loại bỏ hoàn toàn khái niệm Entropy và chuyển sang dùng khoảng cách Manhattan"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 48–51 trình bày các cải tiến của C4.5 gồm: tỉa luật (trang 48), rời rạc hóa thuộc tính liên tục bằng ngưỡng trung bình của cặp kề nhau khác nhãn (trang 49–50), và dùng độ đo Gain Ratio để tránh thiên vị thuộc tính quá nhiều giá trị (trang 51). [[OPT:3]] sai."
  },
  {
    id: "c4_012",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Hạn chế của độ đo **Information Gain (IG)** khiến thuật toán ID3 thiên vị một số thuộc tính (ví dụ mã ID / số thứ tự `STT` hoặc ngày tháng chi tiết) là gì, và độ đo nào trong slide trang 51 khắc phục điều đó?",
    options: [
      "$IG$ ưu tiên thuộc tính có **rất nhiều giá trị phân biệt** (chia tập $S$ thành nhiều tập con thuần nhất nhưng vô nghĩa); khắc phục bằng **Gain Ratio** chia cho `SplitInformation(S, A)`",
      "$IG$ ưu tiên thuộc tính nhị phân có ít giá trị nhất; khắc phục bằng `Entropy(S)`",
      "$IG$ chỉ tính được khi các lớp cân bằng $50\\%-50\\%$; khắc phục bằng `Euclidean`",
      "$IG$ luôn bằng $0$ với mọi thuộc tính liên tục"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 51: \"Độ đo Information Gain (IG) ưu tiên thuộc tính có nhiều giá trị\". Ví dụ cột `STT` chia mỗi mẫu thành 1 nhánh thuần khiết ($\\text{Entropy}=0$) nên đạt $IG$ cực đại nhưng vô dụng để tổng quát hóa! Do đó C4.5 dùng $\\text{GainRatio}(S, A) = \\frac{IG(S, A)}{\\text{SplitInformation}(S, A)}$ để phạt các thuộc tính tách thành quá nhiều nhánh nhỏ."
  },
  {
    id: "c4_013",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong học xác suất (slide trang 53), giả thiết **xác suất hậu nghiệm cực đại (MAP — Maximum a Posteriori)** được định nghĩa theo công thức nào?",
    options: [
      "$h_{\\text{MAP}} = \\arg\\max_{h \\in H} P(h \\mid D) = \\arg\\max_{h \\in H} P(D \\mid h)\\, P(h)$",
      "$h_{\\text{MAP}} = \\arg\\max_{h \\in H} P(D \\mid h)$",
      "$h_{\\text{MAP}} = \\arg\\min_{h \\in H} P(h \\mid D)$",
      "$h_{\\text{MAP}} = \\arg\\max_{h \\in H} P(D)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 53: $h_{\\text{MAP}} = \\arg\\max_{h \\in H} \\frac{P(D\\mid h)P(h)}{P(D)}$. Do $P(D)$ là hằng số giống nhau với mọi giả thiết $h \\in H$ nên có thể bỏ qua mẫu số $P(D)$ khi tìm $\\arg\\max$. Phương án [[OPT:1]] là Maximum Likelihood (ML), bỏ qua $P(h)$."
  },
  {
    id: "c4_014",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Giả thiết đơn giản hóa quan trọng nhất của bộ phân loại **Naive Bayes (Bayes đơn giản)** là gì?",
    options: [
      "Giả sử các thuộc tính $z_1, z_2, \\dots, z_n$ **độc lập có điều kiện** với nhau khi biết nhãn lớp $c_i$, tức $P(z_1, \\dots, z_n \\mid c_i) = \\prod_{j=1}^{n} P(z_j \\mid c_i)$",
      "Giả sử tất cả các nhãn lớp $c_i$ luôn có xác suất tiên nghiệm bằng nhau $P(c_i) = \\frac{1}{|C|}$",
      "Giả sử mọi thuộc tính đều độc lập tuyệt đối không điều kiện: $P(z_1, \\dots, z_n) = \\prod P(z_j)$",
      "Giả sử các thuộc tính không có mối liên hệ gì với nhãn phân loại $c_i$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 56: \"Giả sử trong phương pháp phân loại Naïve Bayes: Các thuộc tính là độc lập có điều kiện với các lớp\", cho phép tách $P(z_1,\\dots,z_n\\mid c_i) = \\prod_{j=1}^n P(z_j\\mid c_i)$ và chọn $c_{\\text{NB}} = \\arg\\max_{c_i\\in C} P(c_i)\\prod_{j=1}^n P(z_j\\mid c_i)$."
  },
  {
    id: "c4_015",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Trong bộ phân loại Naive Bayes, vấn đề gì xảy ra nếu trong dữ liệu huấn luyện **không có mẫu nào** thuộc lớp $c_i$ mang giá trị thuộc tính $z_j$ ($n(c_i, z_j) = 0$), và cách khắc phục theo slide trang 59 là gì?",
    options: [
      "Khi đó $P(z_j \\mid c_i) = 0$ kéo toàn bộ tích $P(c_i)\\prod P(z_k\\mid c_i) = 0$ bất chấp các thuộc tính khác; khắc phục bằng công thức ước lượng Bayes ($m$-estimate): $P(z_j \\mid c_i) = \\frac{n(c_i, z_j) + mp}{n(c_i) + m}$",
      "Khi đó thuật toán chia cho $0$ ở mẫu số $P(c_i)$; khắc phục bằng cách xóa bỏ toàn bộ lớp $c_i$",
      "Khi đó thuật toán chọn ngẫu nhiên một nhãn lớp; khắc phục bằng giảm số thuộc tính",
      "Không có vấn đề gì xảy ra vì phép nhân với $0$ bị bỏ qua trong công thức Naive Bayes"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 59: Nếu $n(c_i, z_j)=0 \\implies P(z_j\\mid c_i)=0$, làm cả tích xác suất của lớp $c_i$ bằng $0$. Để khắc phục (làm trơn), dùng ước lượng Bayes $P(z_j\\mid c_i) = \\frac{n(c_i, z_j) + mp}{n(c_i) + m}$ với $p = 1/k$ ($k$ là số giá trị có thể của thuộc tính $z_j$) và $m$ là trọng số (khi $m=k, p=1/k$ chính là làm trơn Laplace cộng $1$)."
  },
  {
    id: "c4_016",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi thuộc tính $x_i$ là giá trị **liên tục** (ví dụ chiều cao, cân nặng), mô hình **Gaussian Naive Bayes** (slide trang 60) tính $P(x_i = v \\mid y)$ bằng cách nào?",
    options: [
      "Giả sử giá trị thuộc tính $x_i$ gắn với mỗi nhãn lớp $y$ tuân theo phân bố chuẩn (Gauss) với trung bình $\\mu_y$ và phương sai $\\sigma_y^2$, rồi dùng hàm mật độ Gauss để tính",
      "Rời rạc hóa bắt buộc mọi số thực thành 2 giá trị $\\{0, 1\\}$",
      "Đếm số lần giá trị $v$ xuất hiện chính xác tuyệt đối trong tập huấn luyện rồi chia cho $n(y)$",
      "Tính khoảng cách Euclid tới mẫu gần nhất"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 60: Gaussian Naive Bayes giả sử đặc trưng liên tục ứng với mỗi nhãn $y$ tuân theo phân bố Gauss: $P(x_i=v\\mid y) = \\frac{1}{\\sqrt{2\\pi\\sigma_y^2}} \\exp\\left(-\\frac{(v-\\mu_y)^2}{2\\sigma_y^2}\\right)$."
  },
  {
    id: "c4_017",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thuật toán Học dựa trên láng giềng gần nhất (**k-NN**) còn được gọi bằng những tên gọi nào trong slide trang 63, và vì sao?",
    options: [
      "**Instance-based learning** (học dựa trên ví dụ)",
      "**Lazy learning** (học lười — vì giai đoạn huấn luyện chỉ lưu lại tập mẫu mà chưa xây dựng mô hình tổng quát, việc tính toán dồn sang lúc dự đoán)",
      "**Memory-based learning** (học dựa trên bộ nhớ)",
      "**Eager probabilistic learning** (học xác suất háo hức)"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 63 liệt kê đúng 3 tên gọi khác của Nearest Neighbors learning: Instance-based learning, Lazy learning, và Memory-based learning. Giai đoạn học chỉ lưu lại các ví dụ huấn luyện chứ chưa xây mô hình tường minh."
  },
  {
    id: "c4_018",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong thuật toán **k-NN**, cơ chế dự đoán đầu ra cho mẫu mới $z$ ở bài toán **Phân loại** và bài toán **Hồi quy** khác nhau như thế nào?",
    options: [
      "Phân loại: gán $z$ vào **nhãn chiếm số đông** (majority vote) trong $k$ láng giềng gần nhất; Hồi quy: dự đoán bằng **trung bình cộng** giá trị đích của $k$ láng giềng gần nhất ($y_z = \\frac{1}{k}\\sum_{x\\in NB(z)} y_x$)",
      "Phân loại: lấy trung bình cộng nhãn; Hồi quy: lấy nhãn chiếm số đông",
      "Cả Phân loại và Hồi quy đều chỉ lấy giá trị của $1$ láng giềng gần nhất",
      "Hồi quy không sử dụng hàm khoảng cách giữa $x$ và $z$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 66–67: Trong k-NN phân lớp, $z$ nhận nhãn đa số của $k$ láng giềng gần nhất; trong k-NN hồi quy, $y_z = \\frac{1}{k}\\sum_{x\\in NB(z)} y_x$."
  },
  {
    id: "c4_019",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Về cách chọn tham số $k$ trong thuật toán **k-NN** (slide trang 68), những nhận định nào sau đây là ĐÚNG?",
    options: [
      "Chọn $k = 1$ thường kém chính xác và dễ bị ảnh hưởng bởi nhiễu (mẫu bất thường hoặc mẫu bị gán nhãn sai)",
      "Với bài toán phân loại $2$ lớp, $k$ thường được chọn là **số lẻ** ($3, 5, 7, \\dots$) để tránh trường hợp hòa tỉ lệ phiếu bầu giữa hai lớp",
      "Chọn $k$ quá lớn (ví dụ $k = N$, toàn bộ tập dữ liệu) luôn cho độ chính xác $100\\%$",
      "Thường chọn $k > 1$ để tăng độ ổn định khi phân loại hoặc dự đoán"
    ],
    correctAnswers: [0, 1, 3],
    explanation: "Slide trang 68: Chọn $k=1$ nhạy cảm với nhiễu/outlier hoặc nhãn sai; nên chọn $k>1$, và với bài toán 2 lớp thường chọn $k$ lẻ để tránh hòa. [[OPT:2]] sai vì nếu $k=N$, mọi điểm mới đều bị dự đoán theo lớp đa số của toàn tập dữ liệu (underfitting nặng)."
  },
  {
    id: "c4_020",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Hai hàm khoảng cách chuẩn được trình bày công thức tường minh trong slide k-NN (trang 69) là **Euclid** và **Manhattan**. Công thức nào tương ứng đúng?",
    options: [
      "Euclid: $d(x, z) = \\sqrt{\\sum_{i=1}^n (x_i - z_i)^2}$; Manhattan: $d(x, z) = \\sum_{i=1}^n |x_i - z_i|$",
      "Euclid: $d(x, z) = \\sum_{i=1}^n |x_i - z_i|$; Manhattan: $d(x, z) = \\sqrt{\\sum_{i=1}^n (x_i - z_i)^2}$",
      "Euclid: $d(x, z) = \\max_i |x_i - z_i|$; Manhattan: $d(x, z) = \\sum_{i=1}^n (x_i - z_i)$",
      "Cả hai đều có công thức $\\sum_{i=1}^n (x_i - z_i)^2$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 69: Khoảng cách Euclid (L2) là căn bậc hai tổng bình phương hiệu, còn khoảng cách Manhattan (L1) là tổng giá trị tuyệt đối hiệu các tọa độ."
  },
  {
    id: "c4_021",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Khi có hai thuộc tính đạt cùng giá trị Information Gain cao nhất trong thuật toán ID3 (như thường gặp trong bài tập và đề thi), quy ước xử lý hòa (tie-breaking) chuẩn mực để đảm bảo kết quả duy nhất là gì?",
    options: [
      "Chọn thuộc tính theo thứ tự ưu tiên từ **trái sang phải** trong bảng dữ liệu (hoặc theo thứ tự bảng chữ cái nếu bảng trình bày theo hàng)",
      "Luôn chọn thuộc tính nằm ở cột ngoài cùng bên phải",
      "Hợp nhất hai thuộc tính đó thành một thuộc tính mới",
      "Dừng thuật toán và trả về cây rỗng"
    ],
    correctAnswers: [0],
    explanation: "Mọi đề thi D23 đều ghi chú rõ: \"Trong trường hợp nhiều thuộc tính có cùng độ ưu tiên thì chọn theo thứ tự từ trái sang phải\" (hoặc thứ tự bảng chữ cái nếu các thuộc tính xếp theo dòng $A, B, C$)."
  },
  {
    id: "c4_022",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Một sai lầm phổ biến khi áp dụng **Naive Bayes** hoặc **ID3** trên bảng dữ liệu huấn luyện có cột định danh (như `STT` hoặc `Tên` cá thể khác nhau từng dòng) là gì?",
    options: [
      "Đưa nhầm cột định danh như `STT` hoặc `Tên` vào tính xác suất điều kiện thay vì loại bỏ cột định danh và chỉ tính trên các thuộc tính mô tả",
      "Tính xác suất tiên nghiệm $P(c_i)$ bằng cách lấy số mẫu lớp $c_i$ chia cho tổng số mẫu $N$",
      "So sánh $P(+)\\prod P(z_j\\mid +)$ với $P(-)\\prod P(z_j\\mid -)$ mà không cần chia cho mẫu số $P(z_1,\\dots,z_n)$",
      "Bỏ qua mẫu số chung $P(z)$ khi so sánh các lớp"
    ],
    correctAnswers: [0],
    explanation: "Xem Câu 4.6 & 4.7 trong `Ngân hàng TTNT`: bảng có cột `TT` (số thứ tự) và `Tên` (`Hoa, Lan, Xuân...` đều khác nhau). Đây là các cột định danh cá thể, không phải thuộc tính tổng quát hóa (nếu đưa `Tên = Cường` vào Naive Bayes thì $P(\\text{Tên}=\\text{Cường}\\mid +) = 0$!). Còn [[OPT:1]], [[OPT:2]], [[OPT:3]] là các bước làm ĐÚNG của Naive Bayes."
  },
  {
    id: "c4_023",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "So sánh chi phí tính toán ở hai giai đoạn **Huấn luyện (Training)** và **Dự đoán (Testing/Classification)** giữa ID3, Naive Bayes và k-NN, những nhận định nào sau đây ĐÚNG?",
    options: [
      "k-NN gần như không tốn chi phí tính toán ở giai đoạn huấn luyện ($O(1)$ chỉ lưu dữ liệu), nhưng tốn chi phí ở giai đoạn dự đoán vì phải tính khoảng cách tới toàn bộ tập huấn luyện",
      "ID3 tốn chi phí ở giai đoạn huấn luyện (tính Entropy/IG để dựng cây), nhưng giai đoạn phân loại mẫu mới rất nhanh (duyệt từ gốc tới lá theo chiều cao cây)",
      "Naive Bayes chỉ cần quét tập huấn luyện để tính bảng tần suất $P(c_i)$ và $P(z_j\\mid c_i)$, sau đó phân loại mẫu mới nhanh theo số thuộc tính $O(n\\cdot |C|)$",
      "k-NN có giai đoạn huấn luyện chậm nhất vì phải tìm khoảng cách giữa mọi cặp điểm trước"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "k-NN là lazy learning nên huấn luyện chỉ lưu trữ, dự đoán mới tính khoảng cách tới $N$ mẫu ([[OPT:3]] sai). Ngược lại, ID3 và Naive Bayes là eager learning: học mô hình (cây / bảng xác suất) trong lúc huấn luyện, và suy đoán rất nhanh trên mẫu mới."
  },
  {
    id: "c4_024",
    chapter: "4",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Nếu một thuộc tính $A$ trong bảng dữ liệu có tất cả các mẫu đều mang cùng một giá trị duy nhất (hoặc phân bố nhãn ở mọi nhánh $S_v$ có tỷ lệ giống hệt tập $S$ ban đầu), thì giá trị $IG(S, A)$ bằng bao nhiêu?",
    options: [
      "$IG(S, A) = 0$",
      "$IG(S, A) = 1$",
      "$IG(S, A) = \\text{Entropy}(S)$",
      "$IG(S, A) < 0$"
    ],
    correctAnswers: [0],
    explanation: "Khi mọi nhánh con $S_v$ đều có cùng tỷ lệ lớp như $S$, ta có $\\text{Entropy}(S_v) = \\text{Entropy}(S)$ với mọi $v$, nên $\\sum \\frac{|S_v|}{|S|}\\text{Entropy}(S_v) = \\text{Entropy}(S) \\implies IG(S, A) = 0$. Ngoài ra, bất đẳng thức Jensen đảm bảo $IG(S, A) \\ge 0$ luôn không âm."
  },
  {
    id: "c4_025",
    chapter: "4",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi xử lý thuộc tính có giá trị **liên tục** (ví dụ Nhiệt độ: $56, 60, 80, 90$ với nhãn tương ứng là `Không, Có, Có, Không` như slide trang 50) để dùng trong cây quyết định ID3/C4.5, quy trình đúng gồm những bước nào?",
    options: [
      "Sắp xếp các giá trị của thuộc tính liên tục theo thứ tự tăng dần",
      "Xác định các cặp mẫu nằm kề nhau có **nhãn phân loại khác nhau**, lấy trung bình cộng của hai giá trị làm ngưỡng ứng viên $c$ (ví dụ $(56+60)/2=58$ và $(80+90)/2=85$)",
      "Tính $IG$ cho từng thuộc tính nhị phân hóa $A > c$ / $A \\le c$ và chọn ngưỡng $c$ đem lại $IG$ lớn nhất",
      "Lấy trung bình cộng của tất cả các giá trị trong cột làm ngưỡng duy nhất bất kể nhãn"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 49–50 mô tả chính xác 3 bước [[OPT:0]], [[OPT:1]], [[OPT:2]]: sắp xếp tăng dần, chỉ cần xét điểm giữa tại nơi đổi nhãn (vì ngưỡng tối ưu luôn nằm ở biên đổi nhãn), rồi chọn ngưỡng $c$ tối đa hóa $IG$."
  },
  // --- EXERCISE QUESTIONS (25: c4_026 .. c4_050) ---
  {
    id: "c4_026",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho tập $S$ gồm $14$ ví dụ trong bài toán PlayTennis (slide trang 36 & 39), trong đó có $9$ mẫu $+$ (có) và $5$ mẫu $-$ (không), với $\\text{Entropy}(S) \\approx 0.940$. Thuộc tính **Gió** chia $S$ thành $S_{\\text{yếu}} = [6+, 2-]$ và $S_{\\text{mạnh}} = [3+, 3-]$. Những khẳng định nào sau đây ĐÚNG?",
    options: [
      "$\\text{Entropy}(S_{\\text{mạnh}}) = 1.0$ vì số mẫu $+$ và $-$ bằng nhau ($3 = 3$)",
      "$\\text{Entropy}(S_{\\text{yếu}}) = -\\frac{6}{8}\\log_2\\frac{6}{8} - \\frac{2}{8}\\log_2\\frac{2}{8} \\approx 0.811$",
      "$IG(S, \\text{Gió}) = 0.940 - \\frac{8}{14}(0.811) - \\frac{6}{14}(1.0) \\approx 0.048$",
      "$IG(S, \\text{Gió}) > 0.5$ vì nhánh `Mạnh` có Entropy bằng $1.0$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 39: $|S_{\\text{yếu}}| = 8$, $|S_{\\text{mạnh}}| = 6$. Vì $S_{\\text{mạnh}} = [3+,3-]$ cân bằng nên Entropy $=1.0$. $S_{\\text{yếu}}=[6+,2-]$ có Entropy $\\approx 0.811$. Suy ra $IG(S, \\text{Gió}) \\approx 0.048$ (rất nhỏ, nên [[OPT:3]] sai)."
  },
  {
    id: "c4_027",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Trong bài toán PlayTennis (slide trang 40–41): tại nút gốc $S$ có $IG(S,\\text{Trời})=0.248$, $IG(S,\\text{Nhiệt độ})=0.029$, $IG(S,\\text{Độ ẩm})=0.151$, $IG(S,\\text{Gió})=0.048$. Tại nhánh con $S_{\\text{nắng}}$ có $IG(S_{\\text{nắng}},\\text{Nhiệt độ})=0.57$, $IG(S_{\\text{nắng}},\\text{Độ ẩm})=0.97$, $IG(S_{\\text{nắng}},\\text{Gió})=0.019$. Thuộc tính nào được chọn ở nút gốc và ở nút con của nhánh `Nắng`?",
    options: [
      "Nút gốc: **Trời**; Nút con nhánh `Nắng`: **Độ ẩm**",
      "Nút gốc: **Độ ẩm**; Nút con nhánh `Nắng`: **Nhiệt độ**",
      "Nút gốc: **Trời**; Nút con nhánh `Nắng`: **Trời**",
      "Nút gốc: **Gió**; Nút con nhánh `Nắng`: **Độ ẩm**"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 40–41: Ở nút gốc, `Trời` có $IG=0.248$ lớn nhất nên làm gốc. Ở nhánh con `Nắng`, `Trời` bị loại (đã dùng ở cha) và `Độ ẩm` có $IG=0.97$ lớn nhất nên được chọn."
  },
  {
    id: "c4_028",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c4_bt1_table.png",
    question: "Cho bảng dữ liệu Bài tập 1 (slide trang 42):\n\n| Màu | Loại | Hãng | f |\n|---|---|---|---|\n| Trắng | 7 chỗ | Toyota | - |\n| Đen | 7 chỗ | Honda | + |\n| Trắng | 5 chỗ | Honda | - |\n| Đen | 5 chỗ | Toyota | + |\n| Đỏ | 7 chỗ | Honda | + |\n| Đỏ | 5 chỗ | Honda | - |\n| Trắng | 5 chỗ | Toyota | + |\n\nSử dụng thuật toán ID3, thuộc tính nào được chọn làm **nút gốc** của cây quyết định?",
    options: [
      "**Màu** (với $IG(S, \\text{Màu}) \\approx 0.306$, lớn hơn hẳn $IG(S,\\text{Loại}) = IG(S,\\text{Hãng}) \\approx 0.020$)",
      "**Loại** (vì $IG(S,\\text{Loại})$ lớn nhất và đứng trước `Hãng`)",
      "**Hãng** (vì $IG(S,\\text{Hãng}) \\approx 0.52$)",
      "Không chọn được vì cả 3 thuộc tính có $IG = 0$"
    ],
    correctAnswers: [0],
    explanation: "$S$ có 7 mẫu: $[4+, 3-] \\implies H(S) \\approx 0.9852$.\n- Theo **Màu**: `Trắng` $[1+, 2-]$ ($H \\approx 0.9183$), `Đen` $[2+, 0-]$ ($H = 0$), `Đỏ` $[1+, 1-]$ ($H = 1$). Phần dư $= \\frac{3}{7}(0.9183) + \\frac{2}{7}(0) + \\frac{2}{7}(1) \\approx 0.6793 \\implies IG(S, \\text{Màu}) \\approx 0.3060$.\n- Theo **Loại**: `7 chỗ` $[2+, 1-]$, `5 chỗ` $[2+, 2-] \\implies IG \\approx 0.0202$.\n- Theo **Hãng**: `Toyota` $[2+, 1-]$, `Honda` $[2+, 2-] \\implies IG \\approx 0.0202$.\nVậy chọn **Màu** làm nút gốc."
  },
  {
    id: "c4_029",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Ví dụ phân loại Bayes đơn giản (slide trang 58 — Mua máy tính): Tập học có $14$ mẫu ($9$ `Yes`, $5$ `No`). Với mẫu mới `(Age=Young, Income=Medium, Student=Yes, Credit_Rating=Fair)`, biết các tần suất:\n- Trong $9$ mẫu `Yes`: `Young`=2, `Medium`=4, `Student=Yes`=6, `Credit=Fair`=6.\n- Trong $5$ mẫu `No`: `Young`=3, `Medium`=2, `Student=Yes`=1, `Credit=Fair`=2.\nHãy tính điểm $P(c_i)\\prod P(z_j\\mid c_i)$ và kết luận phân lớp:",
    options: [
      "`Yes`: $\\approx 0.0282$, `No`: $\\approx 0.0069 \\implies$ Phân loại là **Yes**",
      "`Yes`: $\\approx 0.0069$, `No`: $\\approx 0.0282 \\implies$ Phân loại là **No**",
      "`Yes`: $\\approx 0.0439$, `No`: $\\approx 0.0192 \\implies$ Phân loại là **Yes**",
      "Hai lớp có xác suất bằng nhau nên không phân loại được"
    ],
    correctAnswers: [0],
    explanation: "Tính trực tiếp:\n- Lớp `Yes`: $\\frac{9}{14} \\times \\frac{2}{9} \\times \\frac{4}{9} \\times \\frac{6}{9} \\times \\frac{6}{9} = \\frac{9}{14} \\times \\frac{2}{9} \\times \\frac{4}{9} \\times \\frac{2}{3} \\times \\frac{2}{3} \\approx 0.0282$.\n- Lớp `No`: $\\frac{5}{14} \\times \\frac{3}{5} \\times \\frac{2}{5} \\times \\frac{1}{5} \\times \\frac{2}{5} \\approx 0.0069$.\nVì $0.0282 > 0.0069$ nên phân loại là **Yes**."
  },
  {
    id: "c4_030",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Ví dụ Gaussian Naive Bayes (slide trang 61): Cho dữ liệu chiều cao (cm) theo giới tính:\n- `Nam` (4 mẫu): $175, 168, 171, 166$\n- `Nữ` (5 mẫu): $158, 157, 161, 160, 164$\nTính giá trị trung bình $\\mu$ và phương sai $\\sigma^2$ (theo mẫu $n-1$ hoặc tổng thể $n$) của hai lớp, và dự đoán nhãn cho người cao $165\\text{ cm}$:",
    options: [
      "$\\mu_{\\text{Nam}} = 170,\\; \\mu_{\\text{Nữ}} = 160$; người cao $165\\text{ cm}$ có xác suất là **Nam** cao hơn **Nữ** (vì $\\sigma^2_{\\text{Nam}} > \\sigma^2_{\\text{Nữ}}$, điểm $165$ chỉ lệch $5\\text{ cm}$ trên phân bố rộng hơn của Nam)",
      "$\\mu_{\\text{Nam}} = 170,\\; \\mu_{\\text{Nữ}} = 160$; xác suất là **Nữ** cao hơn **Nam** vì $P(\\text{Nữ}) = 5/9 > 4/9$",
      "$\\mu_{\\text{Nam}} = 171,\\; \\mu_{\\text{Nữ}} = 159$; xác suất hai lớp bằng nhau tuyệt đối",
      "Không thể tính bằng Gaussian Naive Bayes vì $165$ không nằm trong tập huấn luyện"
    ],
    correctAnswers: [0],
    explanation: "$\\mu_{\\text{Nam}} = \\frac{175+168+171+166}{4} = 170$, $\\mu_{\\text{Nữ}} = \\frac{158+157+161+160+164}{5} = 160$. Độ lệch $|165-170| = |165-160| = 5$. Tuy nhiên phương sai của Nam lớn hơn hẳn ($\\sigma^2_{\\text{Nam}} = 11.5$ so với $\\sigma^2_{\\text{Nữ}} = 6.0$ theo $n$, hoặc $15.33$ so với $7.50$ theo $n-1$): tính cụ thể $P(\\text{Nam})P(165\\mid\\text{Nam}) \\approx 0.0176$ (hoặc $0.0200$) đều lớn hơn $P(\\text{Nữ})P(165\\mid\\text{Nữ}) \\approx 0.0113$ (hoặc $0.0153$). Vậy người này được phân vào lớp **Nam**."
  },
  {
    id: "c4_031",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/c4_knn_table.png",
    question: "Cho bảng dữ liệu Bài tập k-NN (slide trang 70):\n\n| Mẫu | A | B | C | D (lớp) | E (hồi quy) |\n|---|---|---|---|---|---|\n| 1 | 2 | 1 | 1 | + | 1.5 |\n| 2 | 2 | 2 | 2 | + | 1.25 |\n| 3 | 1 | 1 | 1 | + | 2 |\n| 4 | 1 | 2 | 1 | + | 2.5 |\n| 5 | 2 | 1 | 2 | - | 0.5 |\n| 6 | 1 | 1 | 2 | - | 0.75 |\n\nSử dụng k-NN (khoảng cách Euclid) với $k = 3$ cho mẫu mới $(A=2, B=2, C=1)$, giá trị dự đoán hồi quy $E$ bằng bao nhiêu?",
    options: [
      "$1.75$ (trung bình của $1.5, 1.25, 2.5$ từ 3 mẫu gần nhất là 1, 2, 4)",
      "$1.50$ (trung bình của các mẫu 1, 2, 3)",
      "$2.00$ (giá trị của mẫu 3)",
      "$+$ (đây là bài toán phân loại, không dự đoán số)"
    ],
    correctAnswers: [0],
    explanation: "Tính bình phương khoảng cách Euclid tới $(2, 2, 1)$:\n- Mẫu 1 $(2,1,1)$: $0+1+0 = 1 \\implies d=1$ ($E=1.5$)\n- Mẫu 2 $(2,2,2)$: $0+0+1 = 1 \\implies d=1$ ($E=1.25$)\n- Mẫu 3 $(1,1,1)$: $1+1+0 = 2 \\implies d=\\sqrt{2}$\n- Mẫu 4 $(1,2,1)$: $1+0+0 = 1 \\implies d=1$ ($E=2.5$)\n- Mẫu 5 $(2,1,2)$: $0+1+1 = 2 \\implies d=\\sqrt{2}$\n- Mẫu 6 $(1,1,2)$: $1+1+1 = 3 \\implies d=\\sqrt{3}$\nBa láng giềng gần nhất là Mẫu 1, 2, 4 (đều có $d=1$). Dự đoán $E = \\frac{1.5 + 1.25 + 2.5}{3} = \\frac{5.25}{3} = 1.75$."
  },
  {
    id: "c4_032",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Với công thức làm trơn ước lượng Bayes trong Naive Bayes (slide trang 59): $P(z_j \\mid c_i) = \\frac{n(c_i, z_j) + mp}{n(c_i) + m}$. Giả sử lớp $c_i$ có $n(c_i) = 4$ mẫu, thuộc tính $z_j$ có $k = 3$ giá trị khả dĩ (nên $p = 1/3$), chọn trọng số $m = 3$, và trong lớp $c_i$ không có mẫu nào mang giá trị $z_j$ ($n(c_i, z_j) = 0$). Giá trị ước lượng $P(z_j \\mid c_i)$ là bao nhiêu?",
    options: [
      "$\\frac{1}{7} \\approx 0.143$",
      "$0$",
      "$\\frac{1}{3} \\approx 0.333$",
      "$\\frac{1}{4} = 0.25$"
    ],
    correctAnswers: [0],
    explanation: "Thay vào công thức: $P(z_j \\mid c_i) = \\frac{0 + 3 \\times (1/3)}{4 + 3} = \\frac{1}{7} \\approx 0.143$. Nhờ làm trơn, xác suất không bị suy biến về $0$."
  },
  {
    id: "c4_033",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c4_bt1_table.png",
    question: "Tính **Gain Ratio** cho thuộc tính `Màu` trên dữ liệu slide trang 42 ($N = 7$ mẫu, trong đó `Màu` chia $S$ thành 3 nhóm có kích thước: `Trắng`=3, `Đen`=2, `Đỏ`=2), biết $IG(S, \\text{Màu}) \\approx 0.306$ và $\\text{SplitInformation}(S, \\text{Màu}) = -\\frac{3}{7}\\log_2\\frac{3}{7} - \\frac{2}{7}\\log_2\\frac{2}{7} - \\frac{2}{7}\\log_2\\frac{2}{7} \\approx 1.557$. Giá trị $\\text{GainRatio}(S, \\text{Màu})$ gần nhất với số nào?",
    options: [
      "$\\approx 0.197$",
      "$\\approx 0.476$",
      "$\\approx 0.306$",
      "$\\approx 5.088$"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 51: $\\text{GainRatio}(S, A) = \\frac{IG(S, A)}{\\text{SplitInformation}(S, A)} = \\frac{0.306}{1.557} \\approx 0.1965 \\approx 0.197$. [[OPT:1]] sai do nhân thay vì chia; [[OPT:3]] đảo ngược phân số."
  },
  {
    id: "c4_034",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho hai điểm dữ liệu 3 chiều $x = (4, 1, 5)$ và $z = (1, 5, 5)$. Khoảng cách **Euclid** và khoảng cách **Manhattan** giữa $x$ và $z$ lần lượt là bao nhiêu?",
    options: [
      "Euclid $= 5$; Manhattan $= 7$",
      "Euclid $= 7$; Manhattan $= 5$",
      "Euclid $= 25$; Manhattan $= 7$",
      "Euclid $= 5$; Manhattan $= 1$"
    ],
    correctAnswers: [0],
    explanation: "Euclid: $\\sqrt{(4-1)^2 + (1-5)^2 + (5-5)^2} = \\sqrt{3^2 + (-4)^2 + 0} = \\sqrt{9+16} = 5$. Manhattan: $|4-1| + |1-5| + |5-5| = 3 + 4 + 0 = 7$."
  },
  {
    id: "c4_035",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề mẫu D23 (Đề 1 — Cho vay):\n\n| Thu nhập | Nhà riêng | Nợ xấu | Cho vay (f) |\n|---|---|---|---|\n| Thấp | Không | Có | Không |\n| Cao | Không | Không | Có |\n| Thấp | Có | Không | Có |\n| Trung bình | Không | Có | Không |\n| Cao | Có | Có | Có |\n| Trung bình | Có | Không | Có |\n| Thấp | Không | Không | Không |\n\nNhững kết quả nào sau đây ĐÚNG khi phân loại mẫu `(Thu nhập: TB, Nhà riêng: Không, Nợ xấu: Không)` bằng **Naive Bayes**?",
    options: [
      "Xác suất tiên nghiệm: $P(\\text{Có}) = \\frac{4}{7}$ và $P(\\text{Không}) = \\frac{3}{7}$",
      "Với nhãn `Có`: $P(\\text{TB}\\mid\\text{Có}) = \\frac{1}{4}$, $P(\\text{Không nhà}\\mid\\text{Có}) = \\frac{1}{4}$, $P(\\text{Không nợ}\\mid\\text{Có}) = \\frac{3}{4} \\implies \\text{Score}(\\text{Có}) = \\frac{4}{7}\\cdot\\frac{1}{4}\\cdot\\frac{1}{4}\\cdot\\frac{3}{4} = \\frac{3}{112} \\approx 0.0268$",
      "Với nhãn `Không`: $P(\\text{TB}\\mid\\text{Không}) = \\frac{1}{3}$, $P(\\text{Không nhà}\\mid\\text{Không}) = \\frac{3}{3}=1$, $P(\\text{Không nợ}\\mid\\text{Không}) = \\frac{1}{3} \\implies \\text{Score}(\\text{Không}) = \\frac{3}{7}\\cdot\\frac{1}{3}\\cdot 1\\cdot\\frac{1}{3} = \\frac{1}{21} \\approx 0.0476$",
      "Kết luận nhãn phân loại của mẫu mới là **Có**"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Cả 3 tính toán ở [[OPT:0]], [[OPT:1]], [[OPT:2]] đều chính xác! So sánh: $\\text{Score}(\\text{Không}) \\approx 0.0476 > \\text{Score}(\\text{Có}) \\approx 0.0268$, nên kết luận phân loại là **Không** ([[OPT:3]] sai)."
  },
  {
    id: "c4_036",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Tiếp tục Câu 4b — Đề mẫu D23 (Đề 1 — bảng Cho vay ở câu trên, $N=7$, $[4\\text{ Có}, 3\\text{ Không}]$, $H(S) \\approx 0.985$). Khi chạy thuật toán **ID3**, thuộc tính nào được chọn làm **nút gốc**?",
    options: [
      "**Nhà riêng** (với $IG \\approx 0.522$, lớn hơn Thu nhập $\\approx 0.306$ và Nợ xấu $\\approx 0.128$)",
      "**Thu nhập** (với $IG \\approx 0.522$)",
      "**Nợ xấu** (với $IG \\approx 0.415$)",
      "**Thu nhập** (do hòa $IG$ và chọn từ trái sang phải)"
    ],
    correctAnswers: [0],
    explanation: "- `Thu nhập`: Thấp $[1+,2-]$, Cao $[2+,0-]$, TB $[1+,1-] \\implies \\text{Rem} = \\frac{3}{7}(0.918)+\\frac{2}{7}(0)+\\frac{2}{7}(1) \\approx 0.679 \\implies IG \\approx 0.306$.\n- `Nhà riêng`: Không $[1+,3-]$, Có $[3+,0-] \\implies \\text{Rem} = \\frac{4}{7}(0.811)+\\frac{3}{7}(0) \\approx 0.464 \\implies IG \\approx 0.522$.\n- `Nợ xấu`: Có $[1+,2-]$, Không $[3+,1-] \\implies \\text{Rem} \\approx 0.857 \\implies IG \\approx 0.128$.\nVậy **Nhà riêng** có $IG$ lớn nhất và được chọn làm nút gốc."
  },
  {
    id: "c4_037",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề mẫu D23 (Đề 2 — Vào ăn nhà hàng):\n\n| Lượng khách | Món ăn | Giá cả | Vào ăn (f) |\n|---|---|---|---|\n| Nhiều | Ngon | Rẻ | Có |\n| Ít | Dở | Rẻ | Có |\n| Nhiều | Ngon | Đắt | Có |\n| Nhiều | Dở | Rẻ | Không |\n| Ít | Ngon | Đắt | Không |\n| Ít | Ngon | Rẻ | Có |\n\nNhững kết luận nào sau đây là ĐÚNG?",
    options: [
      "Khi phân loại mẫu `(Lượng khách: Ít, Món ăn: Dở, Giá cả: Đắt)` bằng **Naive Bayes**, ta có $\\text{Score}(\\text{Có}) = \\frac{4}{6}\\cdot\\frac{2}{4}\\cdot\\frac{1}{4}\\cdot\\frac{1}{4} \\approx 0.0208$ và $\\text{Score}(\\text{Không}) = \\frac{2}{6}\\cdot\\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{1}{2} \\approx 0.0417 \\implies$ nhãn **Không**",
      "Trong thuật toán **ID3**, $IG(S, \\text{Lượng khách}) = 0$ vì cả hai nhánh `Nhiều` ($[2+,1-]$) và `Ít` ($[2+,1-]$) đều giữ nguyên tỷ lệ nhãn như tập gốc $S$ ($[4+,2-]$)",
      "Hai thuộc tính `Món ăn` và `Giá cả` có $IG$ bằng nhau ($\\approx 0.0441$), nên theo quy tắc ưu tiên từ trái sang phải, **Món ăn** được chọn làm nút gốc",
      "Trong ID3, **Giá cả** được chọn làm nút gốc vì `Rẻ` có nhiều mẫu `+` hơn"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra: $S=[4+, 2-] \\implies H(S)\\approx 0.9183$. `Lượng khách`: Nhiều $[2+,1-]$, Ít $[2+,1-] \\implies IG=0$. `Món ăn`: Ngon $[3+,1-]$, Dở $[1+,1-] \\implies IG\\approx 0.0441$. `Giá cả`: Rẻ $[3+,1-]$, Đắt $[1+,1-] \\implies IG\\approx 0.0441$. Vì `Món ăn` và `Giá cả` bằng nhau và `Món ăn` nằm bên trái `Giá cả`, ID3 chọn **Món ăn** làm nút gốc ([[OPT:3]] sai)."
  },
  {
    id: "c4_038",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 1 — Đi dã ngoại): Dữ liệu $N = 8$ mẫu ($5+, 3-$) với 3 thuộc tính `Thời tiết`, `Nhiệt độ`, `Độ ẩm`:\n- `Thời tiết`: Nắng $[5+, 1-]$, Mưa $[0+, 2-]$\n- `Nhiệt độ`: Mát $[5+, 2-]$, Nóng $[0+, 1-]$\n- `Độ ẩm`: Cao $[3+, 0-]$, TB $[2+, 3-]$\nTrong nhánh `Nắng` (gồm 6 mẫu $[5+, 1-]$, trong đó mẫu `-` duy nhất có `Nhiệt độ=Nóng, Độ ẩm=TB`), khi xây dựng cây quyết định hoàn chỉnh bằng ID3, những kết luận nào sau đây ĐÚNG?",
    options: [
      "Nút gốc là **Thời tiết** vì $IG(S, \\text{Thời tiết}) \\approx 0.467$ lớn hơn `Độ ẩm` ($\\approx 0.348$) và `Nhiệt độ` ($\\approx 0.199$)",
      "Nhánh `Thời tiết = Mưa` cho ngay nút lá **$-$** vì chỉ có 2 mẫu đều thuộc lớp $-$",
      "Tại nhánh con `Thời tiết = Nắng`, ta chọn thuộc tính **Nhiệt độ** để phân chia tiếp (vì `Mát` $\\to$ lá $+$, `Nóng` $\\to$ lá $-$ thuần khiết hoàn toàn)",
      "Tại nhánh con `Thời tiết = Nắng`, ta chọn **Độ ẩm** vì `Cao` có 3 mẫu $+$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Tại gốc ($H(S)\\approx 0.954$): `Thời tiết` có $IG \\approx 0.467$ lớn nhất nên làm gốc. Nhánh `Mưa` thuần `-`. Nhánh `Nắng` ($[5+,1-]$) nếu tách theo **Nhiệt độ** thì `Mát` là $[5+,0-]$ ($H=0$), `Nóng` là $[0+,1-]$ ($H=0$) $\\implies IG$ đạt cực đại bằng toàn bộ $H(S_{\\text{Nắng}})$; còn nếu tách theo `Độ ẩm` thì `TB` vẫn còn lẫn $[2+,1-]$ nên $IG$ nhỏ hơn ([[OPT:3]] sai)."
  },
  {
    id: "c4_039",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 2 — Đặt phòng khách sạn, $N = 8$ mẫu $[5+, 3-]$):\n- `Dịch vụ`: Tốt $[3+, 1-]$, Kém $[2+, 2-]$\n- `Giá cả`: Rẻ $[4+, 0-]$, Đắt $[1+, 3-]$\n- `Vị trí`: Gần $[3+, 1-]$, Xa $[2+, 2-]$\nXác định nút gốc theo ID3 và nhãn dự đoán của Naive Bayes cho mẫu `(Dịch vụ = Kém, Giá cả = Đắt, Vị trí = Gần)`:",
    options: [
      "Nút gốc ID3: **Giá cả** ($IG \\approx 0.549$); Naive Bayes dự đoán nhãn **$-$** ($0.0833 > 0.0300$)",
      "Nút gốc ID3: **Dịch vụ**; Naive Bayes dự đoán nhãn **$+$**",
      "Nút gốc ID3: **Giá cả**; Naive Bayes dự đoán nhãn **$+$** ($0.0300 > 0.0150$)",
      "Nút gốc ID3: **Vị trí**; Naive Bayes dự đoán nhãn **$-$**"
    ],
    correctAnswers: [0],
    explanation: "ID3: `Giá cả` chia thành `Rẻ` $[4+,0-]$ và `Đắt` $[1+,3-]$ nên $IG \\approx 0.549$ (vượt xa $0.049$ của `Dịch vụ` và `Vị trí`), chọn **Giá cả**. Naive Bayes: Score($+$) $= \\frac{5}{8}\\cdot\\frac{2}{5}\\cdot\\frac{1}{5}\\cdot\\frac{3}{5} = 0.03$; Score($-$) $= \\frac{3}{8}\\cdot\\frac{2}{3}\\cdot\\frac{3}{3}\\cdot\\frac{1}{3} = \\frac{1}{12} \\approx 0.0833$. Vì $0.0833 > 0.03$ nên chọn **$-$**."
  },
  {
    id: "c4_040",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 3 — Duyệt hồ sơ vay vốn, $N = 8$ mẫu $[4+, 4-]$):\n- `Thu nhập`: Thấp $[1+, 2-]$, Cao $[3+, 2-]$\n- `Lịch sử nợ`: Tốt $[3+, 1-]$, Xấu $[1+, 3-]$\n- `Tài sản`: Không $[1+, 2-]$, Có $[3+, 2-]$\nXác định nút gốc ID3 và kết quả Naive Bayes cho mẫu `(Thu nhập = Thấp, Lịch sử nợ = Xấu, Tài sản = Có)`:",
    options: [
      "Nút gốc ID3: **Lịch sử nợ** ($IG \\approx 0.189$); Naive Bayes: **$-$** ($0.09375 > 0.02344$)",
      "Nút gốc ID3: **Thu nhập**; Naive Bayes: **$-$**",
      "Nút gốc ID3: **Lịch sử nợ**; Naive Bayes: **$+$**",
      "Nút gốc ID3: **Tài sản**; Naive Bayes: **$+$**"
    ],
    correctAnswers: [0],
    explanation: "ID3: $H(S)=1.0$. `Lịch sử nợ` chia thành $[3+,1-]$ và $[1+,3-]$ có $\\text{Rem} = \\frac{4}{8}(0.8113)+\\frac{4}{8}(0.8113) = 0.8113 \\implies IG \\approx 0.1887$, lớn hơn `Thu nhập` và `Tài sản` ($IG \\approx 0.0488$). Naive Bayes: Score($+$) $= \\frac{4}{8}\\cdot\\frac{1}{4}\\cdot\\frac{1}{4}\\cdot\\frac{3}{4} = \\frac{3}{128} \\approx 0.02344$; Score($-$) $= \\frac{4}{8}\\cdot\\frac{2}{4}\\cdot\\frac{3}{4}\\cdot\\frac{2}{4} = \\frac{12}{128} = 0.09375 \\implies$ nhãn **$-$**."
  },
  {
    id: "c4_041",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 4 — Bảng $X_1, X_2, X_3$ gồm 8 mẫu $[5+, 3-]$):\n- $X_1$: $0 \\to [2+, 2-]$, $1 \\to [3+, 1-]$\n- $X_2$: $0 \\to [2+, 2-]$, $1 \\to [3+, 1-]$\n- $X_3$: $0 \\to [1+, 3-]$, $1 \\to [4+, 0-]$\nXét mẫu cuối cùng STT 8 có $(X_1=1, X_2=0, X_3=1)$ (giả sử ẩn nhãn). Những phát biểu nào sau đây ĐÚNG?",
    options: [
      "Nút gốc của cây quyết định theo ID3 là **$X_3$** (với $IG \\approx 0.549$)",
      "Khi dùng Naive Bayes (không làm trơn) trên 8 mẫu để phân loại $(X_1=1, X_2=0, X_3=1)$, xác suất cho lớp $+$ là $\\frac{5}{8}\\cdot\\frac{3}{5}\\cdot\\frac{2}{5}\\cdot\\frac{4}{5} = 0.12$",
      "Nếu không làm trơn, điểm Naive Bayes cho lớp $-$ bằng **$0$** vì không có mẫu $-$ nào có $X_3=1$ ($P(X_3=1\\mid -) = 0$)",
      "Theo quy tắc chọn từ trái sang phải, ID3 chọn **$X_1$** làm nút gốc"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "$IG(S, X_3) \\approx 0.549$ vượt trội so với $IG(S, X_1) = IG(S, X_2) \\approx 0.049$ nên $X_3$ là nút gốc ([[OPT:3]] sai vì chỉ áp dụng trái-phải khi các thuộc tính *hòa* nhau). Trong Naive Bayes, lớp $+$ cho $0.12$, còn lớp $-$ có $P(X_3=1\\mid -)=0$ nên tích bằng $0 < 0.12 \\implies$ dự đoán **$+$**."
  },
  {
    id: "c4_042",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 5 — Mua ô tô cũ, $N = 9$ mẫu $[4+, 5-]$):\n- `Hãng`: Mazda $[1+,0-]$, Kia $[1+,4-]$, Toyota $[2+,1-]$\n- `Kiểu xe`: Sedan $[1+,3-]$, SUV $[3+,2-]$\n- `Số chỗ`: `7` $[2+,2-]$, `5` $[2+,3-]$\nXác định nút gốc ID3 và kết quả Naive Bayes cho mẫu `(Hãng = Kia, Kiểu xe = SUV, Số chỗ = 7)`:",
    options: [
      "Nút gốc ID3: **Hãng** ($IG \\approx 0.284$); Naive Bayes: **$-$** ($0.0711 > 0.0417$)",
      "Nút gốc ID3: **Kiểu xe** ($IG \\approx 0.284$); Naive Bayes: **$+$**",
      "Nút gốc ID3: **Hãng**; Naive Bayes: **$+$** ($0.0417 > 0.0320$)",
      "Nút gốc ID3: **Số chỗ**; Naive Bayes: **$-$**"
    ],
    correctAnswers: [0],
    explanation: "ID3: $H(S)\\approx 0.9911$. `Hãng` có $\\text{Rem} = \\frac{1}{9}(0) + \\frac{5}{9}(0.7219) + \\frac{3}{9}(0.9183) \\approx 0.7072 \\implies IG \\approx 0.2839$, lớn hơn `Kiểu xe` ($0.0911$) và `Số chỗ` ($0.0072$). Naive Bayes: Score($+$) $= \\frac{4}{9}\\cdot\\frac{1}{4}\\cdot\\frac{3}{4}\\cdot\\frac{2}{4} = \\frac{1}{24} \\approx 0.0417$; Score($-$) $= \\frac{5}{9}\\cdot\\frac{4}{5}\\cdot\\frac{2}{5}\\cdot\\frac{2}{5} = \\frac{16}{225} \\approx 0.0711 \\implies$ nhãn **$-$**."
  },
  {
    id: "c4_043",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 6 — Tuyển dụng ứng viên, $N = 8$ mẫu $[5+, 3-]$):\n- `Kinh nghiệm`: Nhiều $[3+,1-]$, Ít $[2+,2-]$\n- `Bằng cấp`: Giỏi $[4+,0-]$, Khá $[1+,3-]$\n- `Phỏng vấn`: Tốt $[3+,1-]$, Kém $[2+,2-]$\nChọn kết quả đúng cho nút gốc ID3 và nhãn Naive Bayes của mẫu `(Kinh nghiệm = Ít, Bằng cấp = Khá, Phỏng vấn = Tốt)`:",
    options: [
      "Nút gốc ID3: **Bằng cấp** ($IG \\approx 0.549$); Naive Bayes: **$-$** ($0.0833 > 0.0300$)",
      "Nút gốc ID3: **Kinh nghiệm**; Naive Bayes: **$+$**",
      "Nút gốc ID3: **Bằng cấp**; Naive Bayes: **$+$**",
      "Nút gốc ID3: **Phỏng vấn**; Naive Bayes: **$-$**"
    ],
    correctAnswers: [0],
    explanation: "`Bằng cấp` chia `Giỏi` thuần $[4+,0-]$ nên $IG \\approx 0.549$ cao nhất. Naive Bayes: Score($+$) $= \\frac{5}{8}\\cdot\\frac{2}{5}\\cdot\\frac{1}{5}\\cdot\\frac{3}{5} = 0.03$; Score($-$) $= \\frac{3}{8}\\cdot\\frac{2}{3}\\cdot\\frac{3}{3}\\cdot\\frac{1}{3} \\approx 0.0833 \\implies$ nhãn **$-$**."
  },
  {
    id: "c4_044",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    question: "Chuyển hóa Câu 4 — Đề thi D23 (Đề 8 — Phê duyệt đơn hàng trực tuyến, $N = 8$ mẫu $[5+, 3-]$):\n- `Lịch sử mua`: Tốt $[4+, 0-]$, Xấu $[1+, 3-]$\n- `Giá trị đơn`: Nhỏ $[3+, 1-]$, Lớn $[2+, 2-]$\n- `Địa chỉ`: Rõ $[3+, 1-]$, Mơ hồ $[2+, 2-]$\nNhãn dự đoán cho `(Lịch sử mua = Xấu, Giá trị đơn = Lớn, Địa chỉ = Rõ)` bằng Naive Bayes và nút gốc ID3 lần lượt là gì?",
    options: [
      "Naive Bayes: **$-$** ($0.0833 > 0.0300$); Nút gốc ID3: **Lịch sử mua** ($IG \\approx 0.549$)",
      "Naive Bayes: **$+$** ($0.0450 > 0.0300$); Nút gốc ID3: **Lịch sử mua**",
      "Naive Bayes: **$-$**; Nút gốc ID3: **Giá trị đơn**",
      "Naive Bayes: **$+$**; Nút gốc ID3: **Địa chỉ**"
    ],
    correctAnswers: [0],
    explanation: "ID3: `Lịch sử mua` chia `Tốt` thuần $[4+,0-]$ và `Xấu` $[1+,3-]$ nên $IG \\approx 0.549$ lớn nhất. Naive Bayes: Score($+$) $= \\frac{5}{8}\\cdot\\frac{1}{5}\\cdot\\frac{2}{5}\\cdot\\frac{3}{5} = 0.03$; Score($-$) $= \\frac{3}{8}\\cdot\\frac{3}{3}\\cdot\\frac{2}{3}\\cdot\\frac{1}{3} \\approx 0.0833 \\implies$ nhãn **$-$**."
  },
  {
    id: "c4_045",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/c4_nh_4_1.png",
    question: "Chuyển hóa Câu 4.1 (Ngân hàng TTNT — Nhạc cụ, $N = 8$ mẫu $[3+, 5-]$):\n- `Loại`: Trống $[0+, 3-]$, Ghita $[2+, 0-]$, Piano $[1+, 2-]$\n- `Độ ồn`: To $[2+, 1-]$, Nhỏ $[1+, 4-]$\n- `Khối lượng`: Nặng $[1+, 3-]$, Nhẹ $[2+, 2-]$\nPhân loại mẫu `(Loại = Piano, Độ ồn = To, KL = Nặng)` bằng Naive Bayes và tìm nút gốc ID3:",
    options: [
      "Naive Bayes: Score($+$) $= \\frac{1}{36} \\approx 0.0278 <$ Score($-$) $= 0.0300 \\implies$ **$-$**; Nút gốc ID3: **Loại** ($IG \\approx 0.610$)",
      "Naive Bayes: Score($+$) $= 0.0556 >$ Score($-$) $= 0.0300 \\implies$ **$+$**; Nút gốc ID3: **Loại**",
      "Naive Bayes: **$-$**; Nút gốc ID3: **Độ ồn**",
      "Naive Bayes: **$+$**; Nút gốc ID3: **Khối lượng**"
    ],
    correctAnswers: [0],
    explanation: "Chú ý độ lệch rất sát trong bài này! Score($+$) $= \\frac{3}{8}\\cdot\\frac{1}{3}\\cdot\\frac{2}{3}\\cdot\\frac{1}{3} = \\frac{2}{72} \\approx 0.02778$. Score($-$) $= \\frac{5}{8}\\cdot\\frac{2}{5}\\cdot\\frac{1}{5}\\cdot\\frac{3}{5} = \\frac{3}{100} = 0.03000$. Vì $0.03000 > 0.02778$ nên nhãn là **$-$**! Với ID3: `Loại` chia hai nhánh thuần khiết (`Trống`, `Ghita`) và `Piano` $[1+,2-]$ nên $\\text{Rem} = \\frac{3}{8}(0.9183) \\approx 0.3444 \\implies IG \\approx 0.6101$ cao nhất."
  },
  {
    id: "c4_046",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c4_knn_table.png",
    question: "Vẫn trên bảng dữ liệu k-NN (slide trang 70): 6 mẫu $(A, B, C; D)$:\n- Mẫu 1: $(2, 1, 1; +)$, Mẫu 2: $(2, 2, 2; +)$, Mẫu 3: $(1, 1, 1; +)$, Mẫu 4: $(1, 2, 1; +)$, Mẫu 5: $(2, 1, 2; -)$, Mẫu 6: $(1, 1, 2; -)$.\nNếu sử dụng **k-NN** ($k = 3$, khoảng cách Euclid) cho bài toán **phân loại nhãn $D$** đối với mẫu mới $(A=2, B=2, C=1)$, kết quả nhãn là gì?",
    options: [
      "Nhãn **$+$** (3 láng giềng gần nhất là Mẫu 1, 2, 4 đều có khoảng cách $1$ và mang nhãn $+$)",
      "Nhãn **$-$** (vì Mẫu 5 và 6 ở gần hơn)",
      "Nhãn **$+$** (do Mẫu 3, 5, 6 gần nhất)",
      "Hòa $1.5$ phiếu mỗi bên nên không phân loại được"
    ],
    correctAnswers: [0],
    explanation: "Khoảng cách từ $(2,2,1)$: Mẫu 1 ($d=1, +$), Mẫu 2 ($d=1, +$), Mẫu 4 ($d=1, +$), Mẫu 3 ($d=\\sqrt{2}, +$), Mẫu 5 ($d=\\sqrt{2}, -$), Mẫu 6 ($d=\\sqrt{3}, -$). Ba láng giềng gần nhất là Mẫu 1, 2, 4 đều có nhãn $+$ $\\implies$ phân loại **$+$**."
  },
  {
    id: "c4_047",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/c4_nh_4_5.png",
    question: "Chuyển hóa Câu 4.5 (Ngân hàng TTNT): Cho 6 mẫu $(A, B, C; D)$:\n- Mẫu 1: $(0, 0, 1; -)$, Mẫu 2: $(0, 0, 0; +)$, Mẫu 3: $(1, 1, 1; +)$, Mẫu 4: $(1, 0, 1; +)$, Mẫu 5: $(0, 1, 0; -)$, Mẫu 6: $(1, 0, 0; -)$.\nNhững kết luận nào sau đây là ĐÚNG?",
    options: [
      "Khi dùng **k-NN** với $k = 3$ (Euclid) cho mẫu $(A=0, B=1, C=1)$, 3 láng giềng gần nhất là Mẫu 1 ($d=1, -$), Mẫu 3 ($d=1, +$) và Mẫu 5 ($d=1, -$) $\\implies$ nhãn **$-$**",
      "Khi chạy **ID3** tìm nút gốc trên bảng 6 mẫu ($[3+, 3-]$, $H(S)=1.0$), $IG(S, B) = 0$ vì $B=0$ có $[2+, 2-]$ và $B=1$ có $[1+, 1-]$",
      "Trong **ID3**, cả $A$ và $C$ đều có $IG \\approx 0.0817$, và theo thứ tự bảng chữ cái thuộc tính **$A$** được chọn làm nút gốc",
      "Khi dùng **k-NN** với $k = 3$, cả 3 láng giềng gần nhất đều mang nhãn $+$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra k-NN tới $(0,1,1)$: Mẫu 1 $(0,0,1) \\to d=1 (-)$; Mẫu 3 $(1,1,1) \\to d=1 (+)$; Mẫu 5 $(0,1,0) \\to d=1 (-)$; các mẫu 2, 4 có $d=\\sqrt{2}$, mẫu 6 có $d=\\sqrt{3}$. Với $k=3$, có 2 phiếu $-$ và 1 phiếu $+$ nên nhãn là **$-$** ([[OPT:3]] sai). Kiểm tra ID3: $A=0\\;[1+,2-], A=1\\;[2+,1-] \\implies IG\\approx 0.0817$; $B=0\\;[2+,2-], B=1\\;[1+,1-] \\implies IG=0$; $C=1\\;[2+,1-], C=0\\;[1+,2-] \\implies IG\\approx 0.0817$. Do $A$ và $C$ hòa nhau, theo bảng chữ cái chọn **$A$**."
  },
  {
    id: "c4_048",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Cho một bài toán 4 mẫu dữ liệu với thuộc tính liên tục `Nhiệt độ`: $(56, \\text{Không}), (60, \\text{Có}), (80, \\text{Có}), (90, \\text{Không})$ (slide trang 50). Nếu dùng tiêu chí chia thành 1 ngưỡng $c \\in \\{58, 85\\}$, tại ngưỡng $c = 58$ (tức chia thành $\\le 58$ và $> 58$), giá trị $IG(S, \\text{Nhiệt độ}_{>58})$ bằng bao nhiêu?",
    options: [
      "$\\approx 0.311$ (vì $H(S) = 1$, nhánh $\\le 58$ có $[0+, 1-]$ và nhánh $> 58$ có $[2+, 1-]$)",
      "$0$ (vì cả hai nhánh đều có tỷ lệ bằng nhau)",
      "$1.0$ (vì cả hai nhánh đều thuần khiết)",
      "$\\approx 0.689$"
    ],
    correctAnswers: [0],
    explanation: "Tập $S$ có 4 mẫu $[2+, 2-] \\implies H(S) = 1$. Với ngưỡng $58$: nhánh $\\le 58$ gồm $1$ mẫu ($[0+, 1-], H=0$); nhánh $> 58$ gồm $3$ mẫu ($[2+, 1-], H \\approx 0.9183$). Do đó $IG = 1 - \\frac{1}{4}(0) - \\frac{3}{4}(0.9183) \\approx 0.3113$."
  },
  {
    id: "c4_049",
    chapter: "4",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/gen_c4_knn_2d.png",
    question: "Cho 4 mẫu điểm 2D trong bài toán phân loại k-NN: $P_1(1, 1; +)$, $P_2(2, 2; +)$, $P_3(5, 5; -)$, $P_4(6, 4; -)$. Xét điểm mới $Q(3, 2)$. Những nhận định nào sau đây ĐÚNG?",
    options: [
      "Theo khoảng cách **Euclid**, khoảng cách tới $P_1, P_2, P_3, P_4$ lần lượt là $\\sqrt{5} \\approx 2.24,\\; 1,\\; \\sqrt{13} \\approx 3.61,\\; \\sqrt{13} \\approx 3.61$",
      "Theo khoảng cách **Manhattan**, khoảng cách tới $P_1, P_2, P_3, P_4$ lần lượt là $3,\\; 1,\\; 5,\\; 5$",
      "Với $k = 3$ (theo cả Euclid hoặc Manhattan), nhãn phân loại cho $Q$ là **$+$** (gồm $P_2, P_1$ mang $+$ và một điểm $-$)",
      "Với $k = 1$, điểm gần nhất với $Q$ là $P_3$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Từ $Q(3,2)$: tới $P_1(1,1)$ có $\\Delta=(2,1) \\implies d_E=\\sqrt{5}, d_M=3$; tới $P_2(2,2)$ có $\\Delta=(1,0) \\implies d_E=1, d_M=1$; tới $P_3(5,5)$ có $\\Delta=(2,3) \\implies d_E=\\sqrt{13}, d_M=5$; tới $P_4(6,4)$ có $\\Delta=(3,2) \\implies d_E=\\sqrt{13}, d_M=5$. Với $k=1$ chọn $P_2 (+)$ ([[OPT:3]] sai); với $k=3$ có 2 điểm $+$ ($P_2, P_1$) và 1 điểm $-$ $\\implies$ nhãn **$+$**."
  },
  {
    id: "c4_050",
    chapter: "4",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    question: "Trong bài toán cây quyết định có tỉa cây chống Overfitting (slide trang 47), một cây đầy đủ đạt $98\\%$ độ chính xác trên tập huấn luyện và $76\\%$ trên tập kiểm tra. Khi thử tỉa lần lượt 3 nhánh con $T_1, T_2, T_3$, độ chính xác trên tập kiểm tra thu được tương ứng là: bỏ $T_1 \\to 80\\%$, bỏ $T_2 \\to 82\\%$, bỏ $T_3 \\to 74\\%$. Theo giải thuật tỉa cây tham lam ở slide trang 47, bước tiếp theo sẽ làm gì?",
    options: [
      "Loại bỏ nhánh con **$T_2$** (vì giúp độ chính xác trên tập kiểm tra cải thiện nhiều nhất lên $82\\%$), sau đó lặp lại kiểm tra tỉa tiếp cho tới khi không thể cải thiện thêm",
      "Loại bỏ nhánh con **$T_3$** để giữ lại nhiều lá nhất",
      "Loại bỏ đồng thời cả $T_1, T_2, T_3$ cùng một lúc mà không cần kiểm tra lại",
      "Dừng tỉa ngay lập tức vì độ chính xác trên tập huấn luyện bị giảm xuống dưới $98\\%$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 47 nêu rõ thuật toán tỉa cây (Reduced Error Pruning): tại mỗi bước, thử loại bỏ các cây con và chọn loại bỏ cây con nào giúp cải thiện kết quả trên *tập kiểm tra* nhiều nhất ($T_2$ tăng từ $76\\%$ lên $82\\%$), rồi lặp lại cho đến khi không còn nhánh nào giúp cải thiện thêm trên tập kiểm tra."
  }
];
