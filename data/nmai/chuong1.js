window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.chuong1 = [
  {
    id: "c1_001",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Theo phân loại trong bài giảng Giới thiệu môn học, 4 nhóm định nghĩa về Trí tuệ nhân tạo (TTNT) được phân chia theo hai trục tiêu chí nào?",
    options: [
      "Suy nghĩ vs. Hành động, và Như con người vs. Hợp lý (Rational)",
      "Học có giám sát vs. Học không giám sát, và Tĩnh vs. Động",
      "Tìm kiếm mù vs. Tìm kiếm có thông tin, và Cục bộ vs. Toàn cục",
      "Cảm nhận vs. Lập kế hoạch, và Logic vs. Xác suất"
    ],
    correctAnswers: [0],
    explanation: "Bốn nhóm định nghĩa TTNT gồm: (1) Suy nghĩ như người, (2) Hành động như người, (3) Suy nghĩ hợp lý, (4) Hành động hợp lý — tức là phân theo 2 trục: Suy nghĩ/Hành động và Như người/Hợp lý. Các phương án [[OPT:1]], [[OPT:2]], [[OPT:3]] là phân loại của Học máy, Tìm kiếm và các lĩnh vực thành phần."
  },
  {
    id: "c1_002",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Một hệ thống Trí tuệ nhân tạo hoàn chỉnh thường bao gồm những khả năng cơ bản nào dưới đây?",
    options: [
      "Cảm nhận (Perception)",
      "Suy diễn (Reasoning)",
      "Hành động (Action)",
      "Biên dịch mã máy (Compilation)"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide `0_Introduction` nêu rõ một hệ thống TTNT hoàn chỉnh thường có 3 khả năng: Cảm nhận (thu nhận thông tin từ môi trường qua camera, sensor), Suy diễn (đưa ra kết luận dựa trên tri thức và thông tin thu nhận), và Hành động (tác động trở lại môi trường). Biên dịch mã máy là khái niệm của trình biên dịch, không phải 3 khả năng cốt lõi của hệ thống AI."
  },
  {
    id: "c1_003",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Một bài toán tìm kiếm trong không gian trạng thái được phát biểu thông qua 5 thành phần nào sau đây?",
    options: [
      "Tập hữu hạn các trạng thái $Q$ và tập trạng thái xuất phát $S \\subseteq Q$",
      "Hàm nối tiếp / toán tử chuyển trạng thái $P(x)$",
      "Xác định đích (tập đích $G \\subseteq Q$ hoặc điều kiện đích) và giá thành đường đi $c(x, a, y) > 0$",
      "Hàm ước lượng heuristic $h(n)$ và bảng xác suất điều kiện CPT"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "5 thành phần phát biểu bài toán tìm kiếm (slide trang 5) gồm: (1) Tập trạng thái $Q$, (2) Tập trạng thái xuất phát $S \\subseteq Q$, (3) Toán tử/hàm nối tiếp $P(x)$, (4) Xác định đích ($G$ hoặc điều kiện), (5) Giá thành đường đi $c(x,a,y)>0$. Hàm heuristic $h(n)$ chỉ có trong tìm kiếm có thông tin, còn CPT thuộc Mạng Bayes."
  },
  {
    id: "c1_004",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong cây tìm kiếm của thuật toán tìm kiếm tổng quát, khái niệm \"nút biên\" (nút mở) và \"nút đóng\" được phân biệt như thế nào?",
    options: [
      "Nút biên là nút đang chờ được mở rộng tiếp (trong danh sách $O$); nút đóng là nút đã được mở rộng",
      "Nút biên là nút đích $G$; nút đóng là nút gốc $S$",
      "Nút biên là nút có độ sâu lớn nhất $m$; nút đóng là nút không có nút con",
      "Nút biên là nút đã bị loại bỏ do lặp; nút đóng là nút nằm trên đường đi tối ưu"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 11: khi mở rộng các trạng thái tạo ra cây tìm kiếm, các nút đang chờ mở rộng tiếp gọi là nút biên (nút mở), còn nút đã mở rộng gọi là nút đóng. Phương án [[OPT:1]] nhầm với nút bắt đầu/đích; [[OPT:2]] nhầm với nút lá/độ sâu tối đa; [[OPT:3]] mô tả sai bản chất danh sách đóng."
  },
  {
    id: "c1_005",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Khi đánh giá một chiến lược tìm kiếm, 4 tiêu chuẩn chuẩn mực được sử dụng gồm những tiêu chuẩn nào?",
    options: [
      "Tính đầy đủ (Completeness) và Tính tối ưu (Optimality)",
      "Độ phức tạp tính toán (Thời gian) và Yêu cầu bộ nhớ (Memory)",
      "Tính chấp nhận được (Admissibility) của tất cả trạng thái",
      "Tính khả vi (Differentiability) của hàm mục tiêu"
    ],
    correctAnswers: [0, 1],
    explanation: "Slide trang 6 & 14 nêu 4 tiêu chuẩn đánh giá thuật toán tìm kiếm: (1) Độ phức tạp tính toán (thời gian/số nút xem xét), (2) Yêu cầu bộ nhớ (số nút tối đa lưu đồng thời), (3) Tính đầy đủ (có tìm ra lời giải nếu bài toán có lời giải không), (4) Tính tối ưu (có tìm ra lời giải tốt nhất không). Tính chấp nhận được là của hàm heuristic, còn tính khả vi không thuộc bài toán tìm kiếm rời rạc."
  },
  {
    id: "c1_006",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong công thức đánh giá độ phức tạp thuật toán tìm kiếm như $O(b^d)$ hay $O(b^m)$, các tham số $b$, $d$, $m$ lần lượt biểu diễn đại lượng gì?",
    options: [
      "$b$: độ rẽ nhánh tối đa; $d$: độ sâu của lời giải nông nhất; $m$: độ sâu tối đa của không gian trạng thái",
      "$b$: số lượng nút đóng; $d$: tổng chi phí đường đi; $m$: số lượng trạng thái đích",
      "$b$: kích thước bộ nhớ; $d$: số bước lặp tối đa; $m$: giá trị heuristic lớn nhất",
      "$b$: độ sâu cây; $d$: độ rẽ nhánh trung bình; $m$: số cung của đồ thị"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 14: $b$ là độ rẽ nhánh tối đa (branching factor) của cây tìm kiếm, $d$ là độ sâu của lời giải (nông nhất), $m$ là độ sâu tối đa của không gian trạng thái (có thể là $\\infty$). Các phương án [[OPT:1]], [[OPT:2]], [[OPT:3]] gán sai ý nghĩa tham số."
  },
  {
    id: "c1_007",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Những đặc điểm nào sau đây là ĐÚNG về Tìm kiếm mù (Uninformed Search)?",
    options: [
      "Chỉ sử dụng các thông tin có trong phát biểu của bài toán để mở rộng các nút theo quy luật có trước",
      "Không sử dụng hàm đánh giá heuristic $h(n)$ để định hướng về phía đích",
      "Bao gồm các thuật toán tiêu biểu như BFS, UCS, DFS, IDS",
      "Luôn đảm bảo tốn ít bộ nhớ hơn tìm kiếm có thông tin"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 15 & 45: Tìm kiếm mù chỉ sử dụng thông tin trong phát biểu bài toán, không có hàm heuristic định hướng tới đích, bao gồm BFS, UCS, DFS, IDS. Phương án [[OPT:3]] sai vì BFS có bộ nhớ hàm mũ $O(b^d)$ tương tự trường hợp xấu nhất của A*."
  },
  {
    id: "c1_008",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thuật toán tìm kiếm theo chiều rộng (BFS) lựa chọn nút nào để mở rộng tiếp theo và sử dụng cấu trúc dữ liệu nào cho danh sách nút mở $O$?",
    options: [
      "Chọn nút nông nhất (gần gốc nhất), dùng hàng đợi FIFO (thêm nút con vào đuôi $O$)",
      "Chọn nút sâu nhất (xa gốc nhất), dùng ngăn xếp LIFO (thêm nút con vào đầu $O$)",
      "Chọn nút có giá thành đường đi $g(n)$ nhỏ nhất, dùng hàng đợi ưu tiên",
      "Chọn nút có giá trị $h(n)$ nhỏ nhất, dùng hàng đợi ưu tiên"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 17 & 20: BFS chọn nút nông nhất trong tập biên và dùng hàng đợi FIFO (lấy nút ở đầu $O$, thêm $P(n)$ vào đuôi $O$). [[OPT:1]] mô tả DFS, [[OPT:2]] mô tả UCS, [[OPT:3]] mô tả Tìm kiếm tham lam."
  },
  {
    id: "c1_009",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Với BFS, phát biểu nào sau đây đúng nhất về độ phức tạp thời gian, bộ nhớ và tính tối ưu?",
    options: [
      "Thời gian $O(b^d)$, bộ nhớ $O(b^d)$, đầy đủ nếu $b$ hữu hạn, tối ưu nếu mọi bước có giá thành bằng nhau ($c = 1$)",
      "Thời gian $O(b^d)$, bộ nhớ $O(bd)$, đầy đủ và luôn tối ưu với mọi giá thành cung dương",
      "Thời gian $O(b^m)$, bộ nhớ $O(bm)$, không đầy đủ và không tối ưu",
      "Thời gian $O(b^{d/2})$, bộ nhớ $O(b^{d/2})$, luôn tối ưu"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 24: BFS có thời gian $1 + b + b^2 + \\dots + b^d = O(b^d)$, bộ nhớ $O(b^d)$ vì phải lưu toàn bộ cây biên. BFS chỉ tối ưu khi giá thành mỗi bước bằng nhau (ví dụ $c=1$), không tối ưu với trọng số cung bất kỳ. [[OPT:1]] nhầm bộ nhớ của IDS; [[OPT:2]] mô tả DFS; [[OPT:3]] mô tả Tìm kiếm hai hướng."
  },
  {
    id: "c1_010",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Vì sao trong thuật toán BFS ta KHÔNG được phép đưa một nút lặp (đã duyệt hoặc đang nằm trong hàng đợi $O$) vào lại hàng đợi?",
    options: [
      "Vì đưa nút lặp vào đuôi hàng đợi không làm thay đổi thứ tự duyệt ưu tiên mà còn có thể gây vòng lặp vô hạn và tốn bộ nhớ",
      "Vì BFS dùng ngăn xếp nên không thể thêm phần tử vào đuôi",
      "Vì đưa nút lặp vào sẽ làm BFS biến thành thuật toán $A^*$",
      "Vì hàng đợi FIFO chỉ chứa được tối đa $b$ phần tử"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 21 & 40 giải thích rõ: đường đi đầu tiên BFS chạm tới một nút luôn có độ sâu nhỏ nhất (nông nhất), nên đường đi lặp tới nút đó không bao giờ tốt hơn về độ sâu; thêm nút lặp vào đuôi FIFO không cải thiện thứ tự duyệt mà gây lặp vô hạn. [[OPT:1]], [[OPT:2]], [[OPT:3]] đều sai."
  },
  {
    id: "c1_011",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thuật toán tìm kiếm theo giá thành thống nhất (UCS) khắc phục hạn chế nào của BFS khi giá thành bước $c(x, a, y)$ giữa các cặp nút không bằng nhau?",
    options: [
      "UCS chọn nút có tổng giá thành đường đi từ gốc $g(n)$ nhỏ nhất để mở rộng trước thay vì nút nông nhất",
      "UCS chỉ tốn bộ nhớ tuyến tính $O(bm)$ thay vì lưu tập biên",
      "UCS sử dụng hàm heuristic $h(n)$ để ước lượng khoảng cách đến đích",
      "UCS luôn mở rộng ít nút hơn DFS trong mọi đồ thị"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 25: khi chi phí các cung không bằng nhau, BFS không đảm bảo tối ưu; UCS chọn nút có $g(n)$ nhỏ nhất trong tập biên để mở rộng trước nên tìm được đường đi có tổng chi phí nhỏ nhất. UCS vẫn là tìm kiếm mù (không dùng $h(n)$) và có thể tốn bộ nhớ hàm mũ."
  },
  {
    id: "c1_012",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Quy tắc xử lý nút lặp trong thuật toán UCS và $A^*$ có điểm chung quan trọng nào sau đây?",
    options: [
      "Nếu tìm thấy đường đi mới tới nút lặp với chi phí tốt hơn (nhỏ hơn), cập nhật nút đó nếu đang trong danh sách chờ $O$, hoặc đưa lại vào danh sách nếu đã phát triển rồi",
      "Luôn bỏ qua mọi nút đã từng xuất hiện trong $O$ hoặc đã mở rộng, bất kể chi phí mới là bao nhiêu",
      "Luôn thêm bản sao mới của nút lặp vào đầu ngăn xếp mà không cần so sánh chi phí",
      "Xóa toàn bộ cây tìm kiếm hiện tại và khởi động lại từ gốc $S$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 28, 40 và 66 nêu rõ: với UCS và $A^*$, nếu nút lặp có giá thành tốt hơn (tức $g_{mới} < g_{cũ}$, kéo theo $f_{mới} < f_{cũ}$), nó sẽ thay thế nút cũ trong danh sách chờ hoặc được đưa lại vào danh sách nếu đã đóng. [[OPT:1]] sai vì có thể làm mất tính tối ưu nếu heuristic không nhất quán hoặc chưa xét hết cạnh; [[OPT:2]] thuộc DFS; [[OPT:3]] sai."
  },
  {
    id: "c1_013",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Những nhận định nào sau đây là ĐÚNG về thuật toán Tìm kiếm theo chiều sâu (DFS)?",
    options: [
      "Không đầy đủ nếu không gian trạng thái có độ sâu vô hạn (hoặc có chu trình không kiểm soát)",
      "Không đảm bảo tìm được lời giải tối ưu",
      "Yêu cầu bộ nhớ chỉ là $O(bm)$, nhỏ hơn nhiều so với $O(b^d)$ của BFS khi $m$ hữu hạn",
      "Luôn mở rộng ít nút hơn BFS trong trường hợp xấu nhất"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 33: DFS không đầy đủ khi độ sâu vô hạn, không tối ưu, độ phức tạp thời gian $O(b^m)$ (rất lớn nếu $m > d$, nên [[OPT:3]] sai) và độ phức tạp bộ nhớ $O(bm)$ (tốt hơn nhiều so với BFS)."
  },
  {
    id: "c1_014",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Theo quy tắc xử lý nút lặp trong slide đối với DFS, trường hợp nào ta CÓ THỂ đưa nút lặp vào ngăn xếp và trường hợp nào KHÔNG?",
    options: [
      "Nếu nút đang nằm trong tập biên thì có thể đưa lại vào đầu ngăn xếp (làm thay đổi thứ tự/nhánh duyệt); nếu nút đã được duyệt rồi (đã đóng) thì KHÔNG đưa vào ngăn xếp nữa",
      "Luôn cấm tuyệt đối mọi nút lặp kể cả khi đang nằm trong tập biên hay đã duyệt",
      "Chỉ đưa vào ngăn xếp nếu nút đã được duyệt rồi, còn nút đang trong tập biên thì bỏ qua",
      "Chỉ đưa vào ngăn xếp nếu chi phí $g(n)$ của nút lặp lớn hơn chi phí cũ"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 34 & 40 ghi chính xác: trong DFS, với một nút đã được duyệt rồi thì không đưa vào ngăn xếp nữa (tránh lặp vô hạn); còn với nút đang trong tập biên, có thể đưa nút lặp vào đầu ngăn xếp vì việc đó làm thay đổi thứ tự duyệt các nút trong ngăn xếp (đổi nhánh tìm kiếm) và có thể thay đổi nghiệm."
  },
  {
    id: "c1_015",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Thuật toán Tìm kiếm sâu dần (IDS — Iterative Deepening Search) kết hợp được những ưu điểm nào của BFS và DFS?",
    options: [
      "Tính đầy đủ và tính tối ưu (tìm lời giải nông nhất gần gốc nhất) như BFS",
      "Yêu cầu bộ nhớ tuyến tính $O(bd)$ nhỏ như DFS",
      "Độ phức tạp thời gian chỉ là $O(d \\cdot b)$ thay vì hàm mũ",
      "Không cần lặp lại việc duyệt các nút ở mức nông"
    ],
    correctAnswers: [0, 1],
    explanation: "Slide trang 37: IDS có tính đầy đủ: Có, tối ưu (với bước chi phí đồng nhất): Có, bộ nhớ $O(bd)$ nhỏ như DFS, và thời gian $O(b^d)$ (vẫn là hàm mũ, không phải $O(d\\cdot b)$). Tuy IDS lặp lại các nút gần gốc ở mỗi vòng tăng giới hạn độ sâu $c$, phần lớn nút nằm ở đáy cây nên tổng thời gian vẫn cùng bậc $O(b^d)$."
  },
  {
    id: "c1_016",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Trong thuật toán IDS, vì sao khi gặp một nút lặp (đã duyệt hoặc đang chờ ở một nhánh khác), ta vẫn CÓ THỂ đưa lại vào tập biên?",
    options: [
      "Vì ở một vòng giới hạn độ sâu $c$, một nút có thể bị chạm ở độ sâu lớn và bị cắt tỉa trước khi mở rộng con, nên cần cho phép xét lại nếu có đường đi nông hơn tới nó để đảm bảo tính đầy đủ và tối ưu",
      "Vì IDS dùng hàng đợi FIFO nên đưa nút lặp vào không ảnh hưởng gì",
      "Vì IDS không lưu trữ trạng thái hiện tại của đường đi",
      "Vì IDS tính giá trị $f(n) = g(n) + h(n)$ như $A^*$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 38 & 40: IDS xử lý nút lặp bằng cách cho phép đưa lại vào tập biên để đảm bảo tính tối ưu (và đầy đủ) của thuật toán, tránh việc một nhánh sâu chạm tới nút trước làm chặn mất đường đi nông hơn qua nút đó. [[OPT:1]], [[OPT:2]], [[OPT:3]] sai về cấu trúc và cơ chế của IDS."
  },
  {
    id: "c1_017",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Khi triển khai thuật toán Tìm kiếm theo hai hướng (Bidirectional Search), những điều kiện và nhận xét nào sau đây là ĐÚNG?",
    options: [
      "Cần sử dụng tìm kiếm theo chiều rộng (BFS) cho cả hai cây; nếu dùng DFS thì hai nhánh có thể phát triển lệch nhau và không gặp nhau",
      "Cần xây dựng được cả hàm sinh nút con $P(x)$ (xuôi từ $S$) và hàm tìm nút cha $D(x)$ (ngược từ $G$)",
      "Độ phức tạp tính toán giảm đáng kể xuống $O(b^{d/2})$ so với $O(b^d)$",
      "Không cần kiểm tra sự trùng nhau giữa nút lá của hai cây"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 41–42 nêu rõ: tìm kiếm hai hướng duy trì một cây từ gốc $S$ (dùng $P(x)$) và một cây từ đích $G$ (dùng $D(x)$), kết thúc khi có lá của hai cây trùng nhau; bắt buộc dùng BFS (không dùng DFS), độ phức tạp là $O(b^{d/2})$. Phương án [[OPT:3]] sai vì bước kiểm tra giao nhau của hai tập biên là cốt lõi của thuật toán."
  },
  {
    id: "c1_018",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thuật toán Tìm kiếm tham lam (Greedy Best-First Search) sử dụng hàm đánh giá $f(n)$ như thế nào?",
    options: [
      "$f(n) = h(n)$, chỉ dựa vào giá trị heuristic ước lượng chi phí từ nút $n$ tới đích",
      "$f(n) = g(n)$, chỉ dựa vào chi phí thực tế từ gốc $S$ tới nút $n$",
      "$f(n) = g(n) + h(n)$, kết hợp chi phí đã đi và ước lượng còn lại",
      "$f(n) = g(n) - h(n)$, ưu tiên nút càng xa đích càng tốt"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 48: Tìm kiếm tham lam mở rộng nút có ước lượng đường đi tới đích nhỏ nhất trước với $f(n) = h(n)$. $f(n)=g(n)$ là UCS; $f(n)=g(n)+h(n)$ là $A^*$; [[OPT:3]] không tồn tại."
  },
  {
    id: "c1_019",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Những nhược điểm nào sau đây thuộc về thuật toán Tìm kiếm tham lam (Greedy Search)?",
    options: [
      "Không đầy đủ: có thể rơi vào vòng lặp vô hạn hoặc đi vào nhánh vô hạn có $h$ nhỏ nhưng không dẫn tới đích",
      "Không tối ưu: có thể chọn đường đi có tổng chi phí thực tế lớn hơn vì bỏ qua $g(n)$",
      "Độ phức tạp thời gian và bộ nhớ trong trường hợp xấu nhất đều là $O(b^m)$",
      "Bắt buộc phải biết trước chi phí tối ưu thực tế $h^*(n)$ mới chạy được"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Slide trang 52: Tìm kiếm tham lam có Đầy đủ: Không, Tối ưu: Không, Thời gian trường hợp xấu nhất $O(b^m)$, Bộ nhớ $O(b^m)$. Phương án [[OPT:3]] sai vì $h(n)$ chỉ là hàm ước lượng heuristic, không cần biết $h^*(n)$."
  },
  {
    id: "c1_020",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong thuật toán $A^*$, hàm đánh giá $f(n) = g(n) + h(n)$ mang ý nghĩa gì?",
    options: [
      "Ước lượng tổng giá thành đường đi tốt nhất từ nút xuất phát $S$, đi qua nút $n$, tới nút đích $G$",
      "Chi phí chính xác tuyệt đối từ $S$ tới $n$ mà không cần xét đến đích $G$",
      "Số lượng cạnh tối thiểu còn lại từ $n$ đến đích $G$",
      "Độ sâu của nút $n$ cộng với bậc rẽ nhánh $b$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 53: $g(n)$ là chi phí thực từ $S$ đến $n$, $h(n)$ là ước lượng heuristic từ $n$ đến đích, do đó $f(n) = g(n) + h(n)$ là ước lượng tổng giá thành đường đi từ $S$ qua $n$ tới đích."
  },
  {
    id: "c1_021",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "exam",
    question: "Hàm heuristic $h(n)$ được gọi là **chấp nhận được (admissible)** khi và chỉ khi nào?",
    options: [
      "Với mọi nút $n$, $0 \\le h(n) \\le h^*(n)$, trong đó $h^*(n)$ là giá thành thực nhỏ nhất để đi từ $n$ tới đích",
      "Với mọi nút $n$, $h(n) \\ge h^*(n)$, tức không bao giờ đánh giá thấp chi phí tới đích",
      "Với mọi nút $n$, $h(n) = g(n)$ trên mọi đường đi",
      "Với mọi cung $(n, m)$, $h(n) + c(n, m) \\le h(m)$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 60 (và Câu 1a trong tất cả các đề thi D23): hàm heuristic chấp nhận được thỏa mãn $h(n) \\le h^*(n)$ với mọi nút $n$ (không ước lượng quá cao chi phí thực tế nhỏ nhất tới đích, và $h(G)=0$). [[OPT:1]] ngược dấu; [[OPT:2]] vô nghĩa; [[OPT:3]] viết sai bất đẳng thức tam giác."
  },
  {
    id: "c1_022",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "exam",
    question: "Trong đề thi tự luận (như Đề số 3 D23), khi sử dụng một hàm heuristic **không chấp nhận được** (tức tồn tại nút $n$ có $h(n) > h^*(n)$), thuật toán $A^*$ bị ảnh hưởng như thế nào?",
    options: [
      "$A^*$ không còn đảm bảo tính tối ưu (có thể tìm ra đường đi có giá thành lớn hơn đường đi tối ưu hoặc mở rộng sai hướng)",
      "$A^*$ chắc chắn rơi vào vòng lặp vô hạn và không bao giờ dừng trên đồ thị hữu hạn",
      "$A^*$ tự động suy biến thành thuật toán DFS",
      "$A^*$ vẫn luôn tìm được lời giải tối ưu nhưng tốn bộ nhớ gấp đôi"
    ],
    correctAnswers: [0],
    explanation: "Định lý tối ưu của $A^*$ đòi hỏi $h(n)$ phải chấp nhận được. Nếu $h(n) > h^*(n)$ tại một nút trên đường đi tối ưu, $f(n)$ có thể bị thổi phồng cao hơn chi phí của một đường đi không tối ưu khác dẫn tới đích, khiến $A^*$ dừng sớm ở nghiệm kém tối ưu. [[OPT:1]] sai vì trên đồ thị hữu hạn có kiểm soát nút lặp, $A^*$ vẫn dừng; [[OPT:2]], [[OPT:3]] sai."
  },
  {
    id: "c1_023",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "medium",
    source: "slide",
    question: "Cho hai hàm heuristic chấp nhận được $h_1(n)$ và $h_2(n)$. Khi nào $h_2$ được gọi là **trội hơn** (tốt hơn) $h_1$?",
    options: [
      "Khi $h_1(n) \\le h_2(n)$ với mọi nút $n$ (và tồn tại nút có $h_1(n) < h_2(n)$)",
      "Khi $h_2(n) \\le h_1(n)$ với mọi nút $n$",
      "Khi $h_2(n) > h^*(n)$ ở nhiều nút hơn $h_1$",
      "Khi $h_2(n) = 0$ với mọi nút $n$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 61: Nếu $h_1$ và $h_2$ đều chấp nhận được và $h_1(n) \\le h_2(n) \\le h^*(n)$ với mọi $n$, thì $h_2$ trội hơn $h_1$. Heuristic trội hơn ước lượng sát giá trị thực $h^*(n)$ hơn nên giúp $A^*$ mở rộng ít nút hơn mà vẫn giữ được tính tối ưu."
  },
  {
    id: "c1_024",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Về thuật toán $A^*$ sâu dần ($IDA^*$), những khẳng định nào sau đây là ĐÚNG theo nội dung slide?",
    options: [
      "Mục tiêu ra đời của $IDA^*$ là giải quyết vấn đề tốn bộ nhớ của $A^*$, đưa bộ nhớ về mức tuyến tính",
      "Thực hiện tìm kiếm theo chiều sâu (DFS) lặp lại trên các nhánh có $f(n)$ không vượt quá ngưỡng $i$, sau mỗi vòng tăng ngưỡng $i \\leftarrow i + \\beta$",
      "Độ phức tạp tính toán (thời gian) của $IDA^*$ nhỏ hơn thuật toán $A^*$ trong mọi trường hợp",
      "Tính tối ưu của thuật toán được gọi là $\\beta$-tối ưu: giá thành lời giải tìm được không vượt quá $\\beta$ so với giá thành lời giải tối ưu"
    ],
    correctAnswers: [0, 1, 3],
    explanation: "Slide trang 63–65: $IDA^*$ khắc phục bộ nhớ lớn của $A^*$ bằng DFS giới hạn ngưỡng $f(n) \\le i$ và tăng $i$ thêm bước nhảy $\\beta$ mỗi vòng; bộ nhớ tuyến tính; $\\beta$-tối ưu. Phương án [[OPT:2]] SAI vì độ phức tạp thời gian của $IDA^*$ lớn hơn $A^*$ do phải duyệt lặp lại các nút nông qua các ngưỡng."
  },
  {
    id: "c1_025",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "So sánh quy tắc xử lý nút lặp giữa Tìm kiếm tham lam và $IDA^*$, khẳng định nào sau đây đúng theo bảng tổng kết trong slide?",
    options: [
      "Tìm kiếm tham lam: KHÔNG đưa nút lặp vào danh sách (vì dễ gây lặp); $IDA^*$: CÓ đưa lại nút lặp vào danh sách",
      "Tìm kiếm tham lam: CÓ đưa nút lặp vào danh sách; $IDA^*$: KHÔNG đưa nút lặp",
      "Cả Tìm kiếm tham lam và $IDA^*$ đều TUYỆT ĐỐI KHÔNG đưa nút lặp vào danh sách",
      "Cả Tìm kiếm tham lam và $IDA^*$ đều cập nhật lại nút theo chi phí $g(n)$ nhỏ nhất trong hàng đợi ưu tiên"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 66 tổng kết: Tham lam — Không (việc đưa vào không thay đổi thứ tự $h$ mà có thể gây vòng lặp); $A^*$ — Có nếu chi phí tốt hơn; $IDA^*$ — Có (tương tự IDS nhằm đảm bảo không bỏ sót đường đi qua các ngưỡng)."
  },
  {
    id: "c1_026",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Trong hai thuật toán BFS và $A^*$, thao tác kiểm tra điều kiện đích (`if n ∈ G, return`) được thực hiện vào thời điểm nào để đảm bảo tính tối ưu?",
    options: [
      "Khi lấy nút $n$ ra khỏi tập biên $O$ để mở rộng (pop), không phải ngay lúc sinh ra nút con",
      "Ngay tại thời điểm nút con vừa được sinh ra từ $P(n)$ trước khi đưa vào $O$",
      "Chỉ kiểm tra sau khi danh sách $O$ đã hoàn toàn rỗng",
      "Kiểm tra ngẫu nhiên một nửa số nút trong $O$"
    ],
    correctAnswers: [0],
    explanation: "Cả giả mã BFS (trang 20), UCS, DFS và $A^*$ (trang 58) đều thực hiện bước 1 lấy nút $n$ khỏi $O$, bước 2 kiểm tra `if n ∈ G, return`. Đặc biệt trong UCS và $A^*$, nếu dừng ngay khi vừa sinh ra nút đích mà chưa xét các nút khác có $f$ nhỏ hơn trong $O$, ta có thể nhận phải đường đi đắt hơn (ví dụ ở slide trang 27: $G_E(154)$ sinh ra trước nhưng chưa tối ưu bằng $G_F(132)$)."
  },
  {
    id: "c1_027",
    chapter: "1",
    type: "multiple",
    category: "theory",
    difficulty: "hard",
    source: "slide",
    question: "Xét bài toán tìm đường đi ngắn nhất trên đồ thị có hướng với chi phí các cung không bằng nhau (ví dụ đều dương nhưng khác 1). Những thuật toán nào sau đây **KHÔNG** đảm bảo tìm được đường đi có tổng chi phí nhỏ nhất?",
    options: [
      "Tìm kiếm theo chiều rộng (BFS)",
      "Tìm kiếm theo chiều sâu (DFS)",
      "Tìm kiếm tham lam (Greedy Search)",
      "Tìm kiếm theo giá thành thống nhất (UCS)"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "BFS chỉ tối ưu theo số cạnh (tối ưu khi $c=1$ mọi cung), không tối ưu khi trọng số cung khác nhau. DFS không tối ưu. Greedy chỉ xét $h(n)$, bỏ qua $g(n)$ nên không tối ưu. Chỉ có UCS (mở rộng theo $g(n)$ nhỏ nhất) là luôn tối ưu với trọng số cung dương."
  },
  {
    id: "c1_028",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Trong ví dụ trò chơi 8 ô (8-puzzle) trên slide, hai hàm heuristic $h_1(n)$ (số ô đặt sai chỗ) và $h_2(n)$ (tổng khoảng cách Manhattan) có mối quan hệ gì?",
    options: [
      "Cả hai đều chấp nhận được và $h_2(n) \\ge h_1(n)$ với mọi trạng thái $n$, nên $h_2$ trội hơn $h_1$",
      "Chỉ có $h_1(n)$ chấp nhận được, còn $h_2(n)$ luôn lớn hơn $h^*(n)$",
      "$h_1(n) \\ge h_2(n)$ với mọi trạng thái $n$, nên $h_1$ trội hơn $h_2$",
      "Cả hai đều là hàm heuristic không chấp nhận được"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 61–62: Mỗi ô sai chỗ cần ít nhất 1 bước đi (còn theo Manhattan là ít nhất $|\\Delta x| + |\\Delta y| \\ge 1$ bước), nên cả $h_1$ và $h_2$ đều chấp nhận được ($\\le h^*(n)$) và $h_1(n) \\le h_2(n)$ với mọi $n$. Do đó $h_2$ trội hơn $h_1$."
  },
  {
    id: "c1_029",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Thuật toán tìm kiếm cục bộ Leo đồi (Hill Climbing) có đặc điểm nhận biết cơ bản nào sau đây?",
    options: [
      "Chỉ xét trạng thái hiện thời và các hàng xóm lân cận để đi lên trạng thái tốt hơn, không lưu đường đi nên tốn ít bộ nhớ nhưng dễ mắc kẹt ở cực trị địa phương",
      "Lưu toàn bộ cây tìm kiếm trong bộ nhớ để đảm bảo luôn tìm được cực trị toàn cục",
      "Luôn mở rộng tất cả các hàng xóm theo hàng đợi FIFO và tìm đường đi ngắn nhất từ gốc",
      "Chấp nhận cả trạng thái xấu hơn với xác suất tăng dần theo thời gian"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 73, 78, 81: Hill Climbing là tìm kiếm cục bộ, chỉ quan tâm trạng thái đích (không lưu đường đi), không tốn bộ nhớ nhưng dễ bị mắc kẹt ở cực trị địa phương (local optimum). [[OPT:3]] sai vì đó là mô tả sai về Tôi thép."
  },
  {
    id: "c1_030",
    chapter: "1",
    type: "single",
    category: "theory",
    difficulty: "easy",
    source: "slide",
    question: "Ý tưởng cốt lõi giúp thuật toán Tôi thép (Simulated Annealing) khắc phục phần nào nhược điểm mắc kẹt ở cực trị địa phương của Leo đồi là gì?",
    options: [
      "Cho phép chấp nhận chuyển sang trạng thái hàng xóm kém hơn với một xác suất $p = e^{-\\Delta(x,y)/T}$ giảm dần khi nhiệt độ $T$ giảm theo thời gian",
      "Thay đổi hàm mục tiêu thành hàm heuristic $f(n) = g(n) + h(n)$ của thuật toán $A^*$",
      "Duyệt toàn bộ không gian trạng thái bằng thuật toán BFS trước khi leo đồi",
      "Chỉ chấp nhận các trạng thái hàng xóm tốt hơn hẳn một ngưỡng cố định $\\beta$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 85–88: Simulated Annealing chấp nhận trạng thái kém hơn ($\Delta = \\text{Obj}(y) - \\text{Obj}(x) > 0$ với bài toán cực tiểu hóa) với xác suất $p = e^{-\\Delta/T}$. Khi $T$ lớn ở giai đoạn đầu, $p$ lớn giúp thoát cực trị địa phương; khi $T$ giảm dần, $p$ nhỏ dần để hội tụ."
  },
  // --- EXERCISE QUESTIONS (30: c1_031 .. c1_060) ---
  {
    id: "c1_031",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/c1_bfs_graph.png",
    question: "Cho đồ thị có hướng như ví dụ BFS trong slide (trang 22) với $S$ là đỉnh xuất phát, $G$ là đích, các cung gồm: $S\\to A, S\\to B, S\\to C, S\\to E$; $A\\to D$; $B\\to F$; $C\\to B, C\\to F, C\\to H$; $D\\to E$; $E\\to G$; $F\\to G$; $H\\to G$. Khi duyệt theo **BFS** (ưu tiên thứ tự chữ cái, tránh nút lặp), thứ tự 4 nút đầu tiên được mở rộng lần lượt là gì?",
    options: [
      "$S, A, B, C$",
      "$S, A, D, E$",
      "$S, E, G, A$",
      "$S, B, C, A$"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 23: Bước 1 mở rộng $S$ đưa $A_S, B_S, C_S, E_S$ vào hàng đợi FIFO $O$. Các bước 2, 3, 4 lần lượt lấy từ đầu hàng đợi ra $A_S, B_S, C_S$. Phương án [[OPT:1]] là thứ tự của DFS ($S, A, D, E, G$)."
  },
  {
    id: "c1_032",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/c1_bfs_graph.png",
    question: "Trên cùng đồ thị ở slide trang 22 ($S\\to A,B,C,E$; $A\\to D$; $D\\to E$; $B\\to F$; $C\\to B,F,H$; $E\\to G$; $F\\to G$; $H\\to G$), thuật toán **DFS** (đưa nút con vào đầu ngăn xếp theo thứ tự bảng chữ cái) trả về đường đi nào và có độ sâu bao nhiêu?",
    options: [
      "$S \\to A \\to D \\to E \\to G$, độ sâu 4",
      "$S \\to E \\to G$, độ sâu 2",
      "$S \\to B \\to F \\to G$, độ sâu 3",
      "$S \\to C \\to H \\to G$, độ sâu 3"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 32: mở rộng $S$ đẩy $[A_S, B_S, C_S, E_S]$ lên đầu ngăn xếp. Lấy $A_S$ sinh $D_A$, đẩy lên đầu; lấy $D_A$ sinh $E_D$, đẩy lên đầu; lấy $E_D$ sinh $G_E$, đẩy lên đầu; lấy $G_E$ là đích. Đường đi thu được là $S \\to A \\to D \\to E \\to G$ với độ sâu 4. Đường $S\\to E\\to G$ là kết quả của BFS."
  },
  {
    id: "c1_033",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_ucs_graph.png",
    question: "Xét bài toán **UCS** (slide trang 26) trên đồ thị có hướng với trọng số cung: $S\\to A(55), S\\to B(42), S\\to C(48), S\\to E(72)$; $A\\to D(45)$; $B\\to F(40)$; $C\\to B(40), C\\to F(68), C\\to H(73)$; $D\\to E(45)$; $E\\to G(82)$; $F\\to G(50)$; $H\\to G(60)$. Trong quá trình chạy UCS, đường đi và tổng chi phí tối ưu tìm được tới $G$ là bao nhiêu?",
    options: [
      "$S \\to B \\to F \\to G$, tổng chi phí $132$",
      "$S \\to E \\to G$, tổng chi phí $154$",
      "$S \\to C \\to F \\to G$, tổng chi phí $166$",
      "$S \\to C \\to H \\to G$, tổng chi phí $181$"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 27: $g(B)=42$, $g(F)=42+40=82$, $g(G)=82+50=132$. Trước đó $E_S(72)$ sinh ra $G_E(72+82=154)$, nhưng khi mở rộng $F_B(82)$ thì $G_F(132) < 154$ nên cập nhật lại $G$ trong tập biên $O$. Cuối cùng mở rộng $G_F$ thu được đường đi $S\\to B\\to F\\to G$ với chi phí $132$."
  },
  {
    id: "c1_034",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_ucs_graph.png",
    question: "Trong ví dụ UCS ở slide trang 26 ($S\\to A(55), B(42), C(48), E(72)$; $A\\to D(45)$; $B\\to F(40)$; $C\\to H(73)$; $F\\to G(50)$; $H\\to G(60)$), sau khi mở rộng $F_B$ ở bước 6 và cập nhật $G_F(132)$ vào tập biên $O$, nút nào sẽ được UCS chọn mở rộng tiếp theo ngay ở bước 7?",
    options: [
      "$D_A(100)$",
      "$G_F(132)$",
      "$H_C(121)$",
      "$E_S(72)$"
    ],
    correctAnswers: [0],
    explanation: "Theo bảng trang 27: Sau bước 6 mở rộng $F_B(82)$, tập biên $O$ gồm $H_C(121), D_A(100), G_F(132)$. Nút có $g$ nhỏ nhất trong $O$ là $D_A(100)$, sau đó mới đến $H_C(121)$, rồi cuối cùng mới là $G_F(132)$. $E_S(72)$ đã được mở rộng ở bước 5."
  },
  {
    id: "c1_035",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_bt1_uninformed.png",
    question: "Cho đồ thị Bài tập 1 (slide trang 43): $S$ xuất phát; đích là $G_1$ hoặc $G_2$. Các cung có hướng: $S\\to A(3), S\\to B(5)$; $A\\to C(4), A\\to D(1)$; $B\\to D(4)$; $C\\to E(1), C\\to F(1)$; $D\\to F(2)$; $E\\to G_1(6)$; $F\\to G_2(5)$. Nếu áp dụng **BFS** (ưu tiên bảng chữ cái), thuật toán tìm được đường đi nào?",
    options: [
      "$S \\to A \\to C \\to E \\to G_1$ (độ sâu 4, tổng chi phí 14)",
      "$S \\to A \\to D \\to F \\to G_2$ (độ sâu 4, tổng chi phí 11)",
      "$S \\to B \\to D \\to F \\to G_2$ (độ sâu 4, tổng chi phí 16)",
      "$S \\to A \\to C \\to F \\to G_2$ (độ sâu 4, tổng chi phí 13)"
    ],
    correctAnswers: [0],
    explanation: "BFS mở rộng lần lượt: $S \\to [A, B]$. Mở $A$ thêm $C, D$ -> $[B, C, D]$. Mở $B$ ($D$ đã có nên không thêm). Mở $C$ thêm $E, F$ -> $[D, E, F]$. Mở $D$ ($F$ đã có). Mở $E$ thêm $G_1$. Mở $F$ thêm $G_2$. Do $G_1$ vào hàng đợi trước $G_2$, BFS mở $G_1$ trước và trả về $S\\to A\\to C\\to E\\to G_1$."
  },
  {
    id: "c1_036",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_bt1_uninformed.png",
    question: "Trên cùng đồ thị Bài tập 1 (slide trang 43: $S\\to A(3), B(5)$; $A\\to C(4), D(1)$; $B\\to D(4)$; $C\\to E(1), F(1)$; $D\\to F(2)$; $E\\to G_1(6)$; $F\\to G_2(5)$), nếu áp dụng **UCS**, đường đi và tổng chi phí tìm được là gì?",
    options: [
      "$S \\to A \\to D \\to F \\to G_2$, tổng chi phí $11$",
      "$S \\to A \\to C \\to F \\to G_2$, tổng chi phí $13$",
      "$S \\to A \\to C \\to E \\to G_1$, tổng chi phí $14$",
      "$S \\to B \\to D \\to F \\to G_2$, tổng chi phí $16$"
    ],
    correctAnswers: [0],
    explanation: "Theo UCS: $A(3), B(5) \\to$ mở $A(3)$ được $D(4), C(7) \\to$ mở $D(4)$ được $F(6) \\to$ mở $B(5)$ ($D$ chi phí $9 > 4$ nên bỏ) $\\to$ mở $F(6)$ được $G_2(11) \\to$ mở $C(7)$ được $E(8)$ ($F$ chi phí $8 > 6$ bỏ) $\\to$ mở $E(8)$ được $G_1(14) \\to$ mở $G_2(11)$. Kết quả: $S\\to A\\to D\\to F\\to G_2$, chi phí $11$."
  },
  {
    id: "c1_037",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/c1_bt1_uninformed.png",
    question: "Trên đồ thị Bài tập 1 (slide trang 43: $S\\to A(3), B(5); A\\to C(4), D(1); B\\to D(4); C\\to E(1), F(1); D\\to F(2); E\\to G_1(6); F\\to G_2(5)$), khi chạy **DFS** (đưa nút con lên đầu ngăn xếp theo thứ tự bảng chữ cái), những khẳng định nào sau đây ĐÚNG?",
    options: [
      "Thứ tự các nút được mở rộng từ đầu đến khi dừng là $S, A, C, E, G_1$",
      "Đường đi tìm được có độ sâu bằng $4$ và tổng chi phí bằng $14$",
      "Các nút $B, D, F$ chưa kịp được mở rộng trước khi thuật toán dừng ở $G_1$",
      "DFS tìm ra đường đi tối ưu có chi phí $11$ tới $G_2$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "DFS từ $S$ đẩy $[A, B]$ -> mở $A$ đẩy $[C, D, B]$ -> mở $C$ đẩy $[E, F, D, B]$ -> mở $E$ đẩy $[G_1, F, D, B]$ -> mở $G_1$ là đích. Vì vậy đường đi là $S\\to A\\to C\\to E\\to G_1$ (độ sâu 4, chi phí $3+4+1+6=14$), các nút $B, D, F$ vẫn nằm trong ngăn xếp chưa được mở rộng. [[OPT:3]] sai vì đó là kết quả của UCS."
  },
  {
    id: "c1_038",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    image: "assets/gen_c1_038.png",
    question: "Cho đồ thị có hướng như slide trang 43 nhưng đổi trọng số $c(D, F) = 4$ và $c(C, F) = 1$, các cung khác giữ nguyên: $S\\to A(3), S\\to B(5); A\\to C(4), A\\to D(1); C\\to E(1), C\\to F(1); E\\to G_1(6); F\\to G_2(5)$. Khi chạy **UCS**, đường đi tối ưu từ $S$ tới đích lúc này là gì?",
    options: [
      "$S \\to A \\to D \\to F \\to G_2$ (chi phí 13) và $S \\to A \\to C \\to F \\to G_2$ (chi phí 13), tùy thứ tự mở rộng/cập nhật",
      "$S \\to A \\to C \\to E \\to G_1$ (chi phí 14)",
      "$S \\to B \\to D \\to F \\to G_2$ (chi phí 18)",
      "$S \\to A \\to D \\to F \\to G_2$ (chi phí 11)"
    ],
    correctAnswers: [0],
    explanation: "Với $c(D, F) = 4$: đường $S\\to A\\to D\\to F\\to G_2$ có chi phí $3+1+4+5 = 13$. Đường $S\\to A\\to C\\to F\\to G_2$ có chi phí $3+4+1+5 = 13$. Đường tới $G_1$ là $3+4+1+6 = 14$. Do $D(4)$ mở trước $C(7)$ nên $F$ được sinh với $g=8$, khi mở $C(7)$ thì $g_{mới}(F)=8$ không nhỏ hơn $8$, vậy kết quả có tổng chi phí $13$."
  },
  {
    id: "c1_039",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_greedy_astar_ex.png",
    question: "Xét đồ thị vô hướng ở slide trang 47 với $S$ xuất phát, $G$ đích, $h$: $S(125), A(123), B(82), C(118), D(115), E(72), F(40), G(0)$. Các cung từ $S$: $S-A(55), S-B(42), S-C(48), S-E(72)$; và $E-G(82), B-F(40), F-G(55)$. Nếu dùng **Tìm kiếm tham lam (Greedy)**, đường đi tìm được là gì và tổng chi phí thực tế bằng bao nhiêu?",
    options: [
      "$S \\to E \\to G$, tổng chi phí thực tế $154$",
      "$S \\to B \\to F \\to G$, tổng chi phí thực tế $137$",
      "$S \\to C \\to F \\to G$, tổng chi phí thực tế $171$",
      "$S \\to A \\to D \\to E \\to G$, tổng chi phí thực tế $227$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 49–51: Greedy chỉ xét $f(n)=h(n)$. Từ $S$ có các kề $A(123), B(82), C(118), E(72)$ nên chọn $E$ (vì $h(E)=72$ nhỏ nhất). Từ $E$ có $G(0), D(115)$ nên chọn $G$. Kết quả: $S\\to E\\to G$ với tổng chi phí $72+82=154$ (kém tối ưu hơn $S\\to B\\to F\\to G$ có chi phí $137$)."
  },
  {
    id: "c1_040",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_greedy_astar_ex.png",
    question: "Vẫn trên đồ thị vô hướng slide trang 47 ($S\\to A(55, h=123), S\\to B(42, h=82), S\\to C(48, h=118), S\\to E(72, h=72)$; $B\\to F(40, h=40)$; $F\\to G(55, h=0)$), khi chạy thuật toán **$A^*$**, tại bước đầu tiên mở rộng $S$, nút nào được chọn mở rộng tiếp theo và giá trị $f$ của nó là bao nhiêu?",
    options: [
      "Chọn $B$ với $f(B) = 42 + 82 = 124$",
      "Chọn $E$ với $f(E) = 72 + 72 = 144$",
      "Chọn $C$ với $f(C) = 48 + 118 = 166$",
      "Chọn $A$ với $f(A) = 55 + 123 = 178$"
    ],
    correctAnswers: [0],
    explanation: "Slide trang 54: Sau khi mở rộng $S$, ta tính $f=g+h$: $f(A)=55+123=178$, $f(B)=42+82=124$, $f(C)=48+118=166$, $f(E)=72+72=144$. Nhỏ nhất là $B$ với $f(B)=124$. Sau đó $B$ mở ra $F$ ($f(F)=82+40=122$), $F$ mở ra $G$ ($f(G)=137+0=137 < 144$), nên $A^*$ tìm ra đường đi tối ưu $S\\to B\\to F\\to G$ chi phí $137$."
  },
  {
    id: "c1_041",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_bt1_astar.png",
    question: "Cho đồ thị Bài tập 1 (slide trang 67) với $S$ xuất phát, $G$ đích:\n- Cung có hướng: $S\\to A(2), S\\to B(3); A\\to D(3); B\\to C(3), B\\to D(1); C\\to E(2); D\\to C(1), D\\to F(3); E\\to G(1); F\\to G(2)$.\n- Heuristic $h$: $S(6), A(4), B(4), C(3), D(4), E(1), F(1), G(0)$.\nKhi chạy **Tìm kiếm tham lam (Greedy)** (ưu tiên chữ cái nếu $h$ bằng nhau), đường đi tìm được là gì?",
    options: [
      "$S \\to A \\to D \\to F \\to G$ (tổng chi phí 10)",
      "$S \\to B \\to C \\to E \\to G$ (tổng chi phí 9)",
      "$S \\to B \\to D \\to C \\to E \\to G$ (tổng chi phí 8)",
      "$S \\to B \\to D \\to F \\to G$ (tổng chi phí 9)"
    ],
    correctAnswers: [1],
    explanation: "Chạy Greedy (chọn $h$ nhỏ nhất, nếu bằng nhau xét chữ cái): Mở $S$: $O=\\{A(4), B(4)\\}$. Chọn $A(4)$ -> mở $A$: $O=\\{B(4), D(4)\\}$. Chọn $B(4)$ -> mở $B$: sinh $C(3)$, còn $D(4)$ đã ở trong $O$ -> $O=\\{C(3), D(4)\\}$. Chọn $C(3)$ -> sinh $E(1)$. Chọn $E(1)$ -> sinh $G(0)$. Chọn $G(0)$ -> kết thúc với đường đi $S\\to B\\to C\\to E\\to G$ (chi phí $3+3+2+1=9$)."
  },
  {
    id: "c1_042",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_bt1_astar.png",
    question: "Vẫn trên đồ thị Bài tập 1 (slide trang 67: $S\\to A(2), B(3); A\\to D(3); B\\to C(3), D(1); C\\to E(2); D\\to C(1), F(3); E\\to G(1); F\\to G(2)$ với $h(S)=6, A=4, B=4, C=3, D=4, E=1, F=1, G=0$), thuật toán **$A^*$** tìm ra đường đi nào và tổng chi phí bao nhiêu?",
    options: [
      "$S \\to B \\to D \\to C \\to E \\to G$, tổng chi phí $8$",
      "$S \\to B \\to C \\to E \\to G$, tổng chi phí $9$",
      "$S \\to B \\to D \\to F \\to G$, tổng chi phí $9$",
      "$S \\to A \\to D \\to F \\to G$, tổng chi phí $10$"
    ],
    correctAnswers: [0],
    explanation: "Chạy $A^*$: Mở $S(6)$ -> $A(2+4=6), B(3+4=7)$. Mở $A(6)$ -> $D(5+4=9)$, $O=\\{B(7), D(9)\\}$. Mở $B(7)$ -> $C(6+3=9)$ và đường mới tới $D$: $g(D)=3+1=4 < 5$, nên cập nhật $D_B$ với $f(D)=4+4=8$. Mở $D(8)$ -> đường mới tới $C$: $g(C)=4+1=5 < 6$ nên cập nhật $C_D$ với $f(C)=5+3=8$, và sinh $F(7+1=8)$. Mở $C(8)$ -> sinh $E(7+1=8)$. Mở $E(8)$ -> sinh $G(8+0=8)$. Mở $F(8)$ -> sinh $G$ chi phí $9 > 8$ (bỏ). Mở $G(8)$ -> kết thúc: $S\\to B\\to D\\to C\\to E\\to G$, chi phí $8$."
  },
  {
    id: "c1_043",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    image: "assets/c1_bt1_astar.png",
    question: "Áp dụng thuật toán **$IDA^*$** với bước nhảy $\\beta = 2$ (ngưỡng khởi đầu $i = 0$, mỗi vòng tăng $i \\leftarrow i + 2$) trên đồ thị Bài tập 1 (slide trang 67, có $f(S)=6$, đường đi tối ưu $S\\to B\\to D\\to C\\to E\\to G$ có chi phí $8$). Những nhận định nào sau đây là ĐÚNG?",
    options: [
      "Tại các ngưỡng $i = 0, 2, 4$, không nút con nào của $S$ đạt $f \\le i$ (vì $f(A)=6, f(B)=7$)",
      "Tại ngưỡng $i = 6$, thuật toán mở rộng được $S$ và $A$ (vì $f(A)=6 \\le 6$), nhưng chưa tới được $D$ (vì $f(D)=9 > 6$)",
      "Tại ngưỡng $i = 8$, thuật toán tìm thấy đích $G$ theo đường đi $S \\to B \\to D \\to C \\to E \\to G$ với chi phí $8$",
      "Thuật toán dừng ngay tại ngưỡng $i = 6$ vì tìm thấy đích qua $A \\to D \\to F \\to G$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Theo giả mã IDA* (slide trang 64): $i$ bắt đầu từ $0$, tăng lần lượt $0 \\to 2 \\to 4 \\to 6 \\to 8$. Với $i=0, 2, 4$: từ $S$ chỉ có $f(A)=6, f(B)=7 > i$ nên không thêm con nào. Với $i=6$: thêm được $A(6)$, từ $A$ chỉ có $D(9) > 6$ nên dừng vòng $i=6$. Với $i=8$: duyệt được $A(6)$ (không mở $D$ qua $A$ vì $f=9>8$), quay sang $B(7) \\to D(8) \\to C(8) \\to E(8) \\to G(8)$ -> tìm thấy đích $G$ chi phí $8$! Do đó [[OPT:3]] sai."
  },
  {
    id: "c1_044",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "slide",
    image: "assets/c1_bt2_astar.png",
    question: "Cho đồ thị Bài tập 2 (slide trang 68) với $S$ xuất phát, hai đích $G_1, G_2$:\n- Cung: $S\\to a(6), S\\to b(6); a\\to c(6); b\\to c(5), b\\to d(1); c\\to e(8), c\\to G_1(5); d\\to f(15); f\\to G_2(17)$.\n- Heuristic $h$: $S(8), a(8), b(10), c(3), d(2), e(9), f(1), G_1(0), G_2(0)$.\nKhi chạy **$A^*$**, hiện tượng đặc biệt nào xảy ra đối với nút $c$?",
    options: [
      "Nút $c$ bị mở rộng 2 lần: lần 1 qua đường $S\\to a\\to c$ ($g=12, f=15$), sau đó khi mở rộng $b$ ($f=16$) tìm thấy đường tốt hơn $S\\to b\\to c$ ($g=11 < 12, f=14$) nên $c$ được đưa lại vào $O$ và mở rộng lại",
      "Nút $c$ không bao giờ được mở rộng vì $A^*$ đi theo nhánh $S\\to b\\to d\\to f\\to G_2$",
      "Nút $c$ được mở rộng qua $b$ trước rồi mới tới $a$ vì $f(b) < f(a)$",
      "Thuật toán dừng ngay khi $c$ sinh ra $G_1$ với $f(G_1) = 17$ mà không mở rộng $b$"
    ],
    correctAnswers: [0],
    explanation: "Kiểm tra từng bước từ đồ thị trang 68: Bước 1 mở $S$ -> $a(6+8=14), b(6+10=16)$. Bước 2 mở $a(14)$ -> $c(12+3=15)$. Bước 3 mở $c(15)$ -> $e(20+9=29), G_1(17+0=17)$. Lúc này trong $O$ còn $b(16), G_1(17), e(29)$, nên bước 4 PHẢI mở $b(16)$! Mở $b$ sinh $d(7+2=9)$ và đường mới tới $c$ có $g=6+5=11 < 12$, $f=11+3=14$. Vì tìm được đường tốt hơn tới nút đã đóng $c$, nên $c$ được đưa lại vào $O$. Bước 5 mở $d(9)$ -> $f(22+1=23)$. Bước 6 mở $c(14)$ lần hai -> cập nhật $G_1(16+0=16)$. Bước 7 mở $G_1(16)$ -> kết thúc!"
  },
  {
    id: "c1_045",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_bt3_astar.png",
    question: "Cho đồ thị Bài tập 3 (slide trang 69) với $S$ xuất phát, $G$ đích:\n- Cung: $S\\to A(1), S\\to B(1); A\\to C(4), A\\to D(3); B\\to E(2), B\\to F(3); C\\to G(6); D\\to H(5); E\\to D(2); F\\to I(1); I\\to H(1); H\\to G(1)$.\n- Hai hàm heuristic $h$ và $i$ như bảng:\n\n| Nút | $S$ | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $I$ | $H$ | $G$ |\n|---|---|---|---|---|---|---|---|---|---|---|\n| $h(n)$ | 6 | 3 | 6 | 5 | 4 | 8 | 3 | 2 | 1 | 0 |\n| $i(n)$ | 9 | 7 | 5 | 6 | 7 | 7 | 3 | 2 | 2 | 0 |\n\nNhận xét nào đúng về tính **chấp nhận được** của $h$ và $i$?",
    options: [
      "Hàm $h$ chấp nhận được; hàm $i$ KHÔNG chấp nhận được (vì tại $S$: $i(S)=9 > h^*(S)=7$, tại $D$: $i(D)=7 > h^*(D)=6$, tại $H$: $i(H)=2 > h^*(H)=1$)",
      "Cả hai hàm $h$ và $i$ đều chấp nhận được",
      "Chỉ có hàm $i$ chấp nhận được, còn hàm $h$ không chấp nhận được tại $E$",
      "Cả hai hàm $h$ và $i$ đều không chấp nhận được"
    ],
    correctAnswers: [0],
    explanation: "Tính khoảng cách ngắn nhất thực tế $h^*(n)$ tới $G$: $h^*(G)=0; h^*(H)=1; h^*(I)=2; h^*(F)=3; h^*(C)=6; h^*(D)=6$ ($D\\to H\\to G$); $h^*(E)=8$ ($E\\to D\\to H\\to G$); $h^*(B)=6$ ($B\\to F\\to I\\to H\\to G$); $h^*(A)=9$ ($A\\to D\\to H\\to G$); $h^*(S)=7$ ($S\\to B\\to F\\to I\\to H\\to G$). So sánh: với mọi $n$, $h(n) \\le h^*(n)$ nên $h$ chấp nhận được. Còn $i$ vi phạm ở $S(9>7), D(7>6), H(2>1)$ nên $i$ không chấp nhận được."
  },
  {
    id: "c1_046",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    image: "assets/c1_bt3_astar.png",
    question: "Sử dụng hàm heuristic $h$ (chấp nhận được) ở Bài tập 3 (slide trang 69–70: $S\\to A(1), B(1); A\\to C(4), D(3); B\\to E(2), F(3); C\\to G(6); D\\to H(5); E\\to D(2); F\\to I(1); I\\to H(1); H\\to G(1)$), thuật toán **$A^*$** mở rộng các nút theo thứ tự nào trước khi dừng ở $G$?",
    options: [
      "$S, A, B, F, I, H, G$ (đường đi $S\\to B\\to F\\to I\\to H\\to G$, chi phí $7$)",
      "$S, B, F, I, H, G$ (không mở rộng $A$)",
      "$S, A, C, G$ (đường đi $S\\to A\\to C\\to G$, chi phí $11$)",
      "$S, A, D, H, G$ (đường đi $S\\to A\\to D\\to H\\to G$, chi phí $10$)"
    ],
    correctAnswers: [0],
    explanation: "Chạy $A^*$ với $h$: Mở $S$ -> $A(1+3=4), B(1+6=7)$. Chọn $A(4)$ -> $C(5+5=10), D(4+4=8)$. Lúc này $O=\\{B(7), D(8), C(10)\\}$. Chọn $B(7)$ -> $E(3+8=11), F(4+3=7)$. Chọn $F(7)$ -> $I(5+2=7)$. Chọn $I(7)$ -> $H(6+1=7)$. Chọn $H(7)$ -> $G(7+0=7)$. Chọn $G(7)$ -> dừng, đường đi tối ưu là $S\\to B\\to F\\to I\\to H\\to G$, chi phí $7$."
  },
  {
    id: "c1_047",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/c1_demau_d1.png",
    question: "Cho đồ thị Đề mẫu D23 (Đề 1 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to a(6), S\\to b(6); a\\to c(6); b\\to c(5), b\\to e(8); c\\to e(6), c\\to G(5); e\\to G(1)$.\n- Heuristic: $h(S)=8, h(a)=8, h(b)=9, h(c)=3, h(e)=1, h(G)=0$.\nThuật toán **$A^*$** tìm được đường đi nào và tổng chi phí bao nhiêu?",
    options: [
      "$S \\to b \\to e \\to G$, tổng chi phí $15$",
      "$S \\to b \\to c \\to G$, tổng chi phí $16$",
      "$S \\to a \\to c \\to G$, tổng chi phí $17$",
      "$S \\to b \\to c \\to e \\to G$, tổng chi phí $18$"
    ],
    correctAnswers: [0],
    explanation: "Kiểm tra: $h^*(G)=0, h^*(e)=1, h^*(c)=5, h^*(b)=9, h^*(a)=11, h^*(S)=15 \\implies h$ chấp nhận được. Chạy $A^*$: Mở $S$ -> $a(6+8=14), b(6+9=15)$. Mở $a(14)$ -> $c(12+3=15)$. Mở $b(15)$ (ưu tiên chữ cái với $c(15)$) -> cập nhật $c(11+3=14)$ và sinh $e(14+1=15)$. Mở $c(14)$ -> $G(16+0=16)$ (còn $e$ qua $c$ là $17>14$ nên không cập nhật). Mở $e(15)$ -> cập nhật $G(15+0=15 < 16)$. Mở $G(15)$ -> kết thúc: $S\\to b\\to e\\to G$, chi phí $15$."
  },
  {
    id: "c1_048",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/c1_demau_d2.png",
    question: "Cho đồ thị Đề mẫu D23 (Đề 2 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to a(6), S\\to b(6); a\\to c(6); b\\to c(5), b\\to d(1); d\\to c(3); c\\to e(8), c\\to G(5)$.\n- Heuristic: $h(S)=8, h(a)=8, h(b)=9, h(c)=3, h(d)=2, h(e)=9, h(G)=0$.\nTrong quá trình chạy **$A^*$**, giá trị $g(c)$ và $f(c)$ tốt nhất được cập nhật qua đường đi nào?",
    options: [
      "Qua $S \\to b \\to d \\to c$ với $g(c)=10, f(c)=13$, dẫn tới đường đi tối ưu $S\\to b\\to d\\to c\\to G$ (chi phí $15$)",
      "Qua $S \\to b \\to c$ với $g(c)=11, f(c)=14$, dẫn tới đường đi $S\\to b\\to c\\to G$ (chi phí $16$)",
      "Qua $S \\to a \\to c$ với $g(c)=12, f(c)=15$, dẫn tới đường đi $S\\to a\\to c\\to G$ (chi phí $17$)",
      "Qua $S \\to b \\to d \\to c \\to e$ với $g(c)=18, f(c)=21$"
    ],
    correctAnswers: [0],
    explanation: "Mở $S$: $a(14), b(15)$. Mở $a(14)$: $c(12+3=15)$. Mở $b(15)$: $d(7+2=9)$ và cập nhật $c(11+3=14)$. Mở $d(9)$: qua $d\\to c$ có $g(c)=7+3=10 < 11$, nên cập nhật $c$ thành $g(c)=10, f(c)=10+3=13$. Tiếp theo mở $c(13)$ -> $G(15+0=15), e(18+9=27)$. Mở $G(15)$ -> kết thúc với $S\\to b\\to d\\to c\\to G$, chi phí $15$."
  },
  {
    id: "c1_049",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/c1_dethi_d1.png",
    question: "Cho đồ thị Đề thi D23 (Đề 1 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(2), S\\to B(4); A\\to C(3), A\\to D(5); B\\to C(1); C\\to G(4); D\\to G(1)$.\n- Heuristic: $h(S)=6, h(A)=5, h(B)=4, h(C)=3, h(D)=1, h(G)=0$.\nNhững phát biểu nào sau đây là ĐÚNG?",
    options: [
      "Hàm $h$ là chấp nhận được vì $h(n) \\le h^*(n)$ tại mọi nút ($h^*(S)=8, h^*(A)=6, h^*(B)=5, h^*(C)=4, h^*(D)=1, h^*(G)=0$)",
      "Mở rộng $S$ thu được $A(7)$ và $B(8)$ trong danh sách nút chờ",
      "Khi mở rộng $A(7)$, danh sách nút chờ gồm $B(8), C(8), D(8)$ (nếu gộp nút và cập nhật) hoặc có mặt $B(8), C(8), D(8)$ với $f=8$",
      "Đường đi do $A^*$ tìm được là $S \\to B \\to C \\to G$ với tổng chi phí $9$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra: $h^*(D)=1, h^*(C)=4, h^*(B)=5, h^*(A)=6, h^*(S)=8$, mọi $h(n) \\le h^*(n)$ nên $h$ chấp nhận được. Mở $S$: $A(2+5=7), B(4+4=8)$. Mở $A(7)$: $C(5+3=8), D(7+1=8)$. Cả $B, C, D$ cùng có $f=8$, mở theo chữ cái: mở $B(8)$ thấy $C$ qua $B$ có $g=5$ bằng $g(C)$ cũ nên không đổi; mở $C(8)$ sinh $G(9+0=9)$; mở $D(8)$ cập nhật $G(8+0=8 < 9)$; mở $G(8)$ -> đường đi tối ưu là $S\\to A\\to D\\to G$ (chi phí $8$), nên [[OPT:3]] sai."
  },
  {
    id: "c1_050",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/c1_dethi_d2.png",
    question: "Cho đồ thị Đề thi D23 (Đề 2 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(2), S\\to B(3); A\\to C(2), A\\to D(4); B\\to D(1); C\\to E(3); D\\to E(2), D\\to G(5); E\\to G(2)$.\n- Heuristic: $h(S)=6, h(A)=5, h(B)=4, h(C)=4, h(D)=3, h(E)=2, h(G)=0$.\nĐường đi và tổng chi phí do thuật toán **$A^*$** tìm được là gì?",
    options: [
      "$S \\to B \\to D \\to E \\to G$, tổng chi phí $8$",
      "$S \\to A \\to C \\to E \\to G$, tổng chi phí $9$",
      "$S \\to B \\to D \\to G$, tổng chi phí $9$",
      "$S \\to A \\to D \\to E \\to G$, tổng chi phí $10$"
    ],
    correctAnswers: [0],
    explanation: "Mở $S$: $A(7), B(7)$. Mở $A(7)$ (ưu tiên chữ cái): $C(4+4=8), D(6+3=9)$. Mở $B(7)$: cập nhật $D(4+3=7 < 9)$. Mở $D(7)$: $E(6+2=8), G(9+0=9)$. Mở $C(8)$ ($E$ qua $C$ có $g=7>6$, bỏ). Mở $E(8)$: cập nhật $G(8+0=8 < 9)$. Mở $G(8)$ -> đường đi $S\\to B\\to D\\to E\\to G$ chi phí $8$."
  },
  {
    id: "c1_051",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/c1_dethi_d3.png",
    question: "Cho đồ thị Đề thi D23 (Đề 3 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(3), S\\to F(2); A\\to B(1), A\\to E(3); F\\to B(3); B\\to C(3), B\\to D(3), B\\to E(1); D\\to G(2); E\\to C(2); C\\to G(1)$.\n- Heuristic: $h(S)=6, h(A)=4, h(F)=4, h(B)=3, h(D)=1, h(E)=3, h(C)=1, h(G)=0$.\nNhững khẳng định nào sau đây ĐÚNG khi giải bài toán bằng $A^*$?",
    options: [
      "Tại bước đầu sau khi mở rộng $S$, danh sách nút chờ là $A(7), F(6)$ nên $F$ được mở rộng trước $A$",
      "Sau khi mở rộng $F(6)$ thu được $B(5+3=8)$, tiếp theo mở rộng $A(7)$ và cập nhật lại $B(4+3=7 < 8)$",
      "Đường đi tối ưu tìm được là $S \\to A \\to B \\to C \\to G$ với tổng chi phí $8$",
      "Nếu tăng $h(A)$ lên thành $7$ thì $h$ vẫn chấp nhận được"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Mở $S$: $A(3+4=7), F(2+4=6)$ -> mở $F(6)$ sinh $B_F(5+3=8)$. Mở $A(7)$ sinh $B_A(4+3=7 < 8)$ nên cập nhật $B$, cùng $E_A(6+3=9)$. Mở $B(7)$ sinh $C(7+1=8), D(7+1=8), E(5+3=8)$. Mở $C(8)$ sinh $G(8+0=8)$; mở $D(8)$ (chi phí $G$ là $9>8$); mở $E(8)$ (chi phí $C$ là $7$ bằng cũ); mở $G(8)$ -> đường đi $S\\to A\\to B\\to C\\to G$, chi phí $8$. [[OPT:3]] sai vì $h^*(A) = 1+3+1 = 5$, nếu tăng $h(A)=7 > 5$ thì $h$ mất tính chấp nhận được."
  },
  {
    id: "c1_052",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    image: "assets/c1_dethi_d4.png",
    question: "Cho đồ thị Đề thi D23 (Đề 4 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(3), S\\to B(2); A\\to C(2), A\\to D(3); B\\to C(4); C\\to D(1), C\\to G(2); D\\to G(2)$.\n- Heuristic: $h(S)=6, h(A)=3, h(B)=4, h(C)=1, h(D)=2, h(G)=0$.\nĐường đi thu được bằng thuật toán **Tìm kiếm tham lam (Greedy)** và thuật toán **$A^*$** lần lượt là gì?",
    options: [
      "Tham lam: $S\\to A\\to C\\to G$ (chi phí 7); $A^*$: $S\\to A\\to C\\to G$ (chi phí 7)",
      "Tham lam: $S\\to B\\to C\\to G$ (chi phí 8); $A^*$: $S\\to A\\to C\\to G$ (chi phí 7)",
      "Tham lam: $S\\to A\\to D\\to G$ (chi phí 8); $A^*$: $S\\to A\\to C\\to D\\to G$ (chi phí 8)",
      "Tham lam: $S\\to A\\to C\\to G$ (chi phí 7); $A^*$: $S\\to B\\to C\\to G$ (chi phí 8)"
    ],
    correctAnswers: [0],
    explanation: "Greedy: từ $S$ xét $h(A)=3 < h(B)=4$ nên chọn $A$; từ $A$ xét $h(C)=1 < h(D)=2$ nên chọn $C$; từ $C$ chọn $G(0)$ -> $S\\to A\\to C\\to G$. Với $A^*$: mở $S$ -> $A(3+3=6), B(2+4=6)$. Ưu tiên chữ cái mở $A(6)$ -> $C(5+1=6), D(6+2=8)$. Mở $B(6)$ ($g(C)=6>5$, bỏ). Mở $C(6)$ -> $G(7+0=7)$ ($D$ có $g=6$ bằng cũ). Mở $G(7)$ -> $S\\to A\\to C\\to G$, chi phí $7$."
  },
  {
    id: "c1_053",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/c1_dethi_d5.png",
    question: "Cho đồ thị Đề thi D23 (Đề 5 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(1), S\\to B(5); A\\to B(2), A\\to C(3), A\\to D(4); B\\to C(4), B\\to D(3), B\\to E(3); C\\to F(5); D\\to E(6), D\\to F(6); E\\to G(1); F\\to G(5)$.\n- Heuristic: $h(S)=9, h(A)=8, h(B)=6, h(C)=7, h(D)=4, h(E)=2, h(F)=3, h(G)=0$.\nNhững nhận định nào sau đây là ĐÚNG?",
    options: [
      "Thuật toán DFS (ưu tiên chữ cái) tìm được đường đi $S \\to A \\to B \\to C \\to F \\to G$ (chi phí 17)",
      "Thuật toán $A^*$ tìm được đường đi $S \\to A \\to B \\to E \\to G$ (chi phí 7)",
      "Hàm heuristic $h$ đã cho là hàm chấp nhận được tại mọi nút",
      "Giá trị thực tế $h^*(B) = 4$ (theo đường $B\\to E\\to G$), nhỏ hơn $h(B) = 6$"
    ],
    correctAnswers: [0, 1, 3],
    explanation: "DFS theo thứ tự chữ cái đi sâu vào $S\\to A\\to B\\to C\\to F\\to G$ (tổng chi phí $1+2+4+5+5=17$). Chạy $A^*$: mở $S$ -> $A(1+8=9), B(5+6=11)$; mở $A$ -> cập nhật $B(3+6=9)$, $C(4+7=11)$, $D(5+4=9)$; mở $B(9)$ -> $E(6+2=8)$ (và $C,D$ kém hơn); mở $E(8)$ -> $G(7+0=7)$; mở $G(7)$ -> $S\\to A\\to B\\to E\\to G$ chi phí $7$. Tuy nhiên $h$ KHÔNG chấp nhận được vì $h^*(B)=4 < h(B)=6$, $h^*(A)=6 < 8$, $h^*(E)=1 < 2$, $h^*(S)=7 < 9$, nên [[OPT:2]] sai."
  },
  {
    id: "c1_054",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "easy",
    source: "exam",
    image: "assets/c1_dethi_d6.png",
    question: "Cho đồ thị Đề thi D23 (Đề 6 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(5), S\\to B(6); A\\to C(1); B\\to C(5), B\\to D(2); C\\to G(5); D\\to G(6)$.\n- Heuristic: $h(S)=7, h(A)=6, h(B)=6, h(C)=4, h(D)=2, h(G)=0$.\nKhi áp dụng **$A^*$**, những khẳng định nào sau đây ĐÚNG?",
    options: [
      "Hàm heuristic $h$ đã cho là chấp nhận được tại mọi nút",
      "Thứ tự các nút được mở rộng lần lượt là $S, A, C, G$ (nút $B$ vẫn nằm trong danh sách chờ với $f(B)=12$)",
      "Đường đi tối ưu tìm được là $S\\to A\\to C\\to G$ với tổng chi phí $11$",
      "Thuật toán mở rộng nút $B$ trước $A$ vì $h(B) = h(A)$ và $c(S, B) > c(S, A)$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Mở $S$: $A(5+6=11), B(6+6=12)$. Chọn $A(11)$ -> sinh $C(6+4=10)$. Lúc này $O=\\{C(10), B(12)\\}$. Chọn $C(10)$ -> sinh $G(11+0=11)$. Chọn $G(11) < B(12)$ -> dừng! Kết quả mở rộng $S, A, C, G$, đường đi $S\\to A\\to C\\to G$, chi phí $11$. Kiểm tra $h^*(S)=11, h^*(A)=6, h^*(B)=8, h^*(C)=5, h^*(D)=6 \\implies h$ chấp nhận được. [[OPT:3]] sai vì $f(A)=11 < f(B)=12$."
  },
  {
    id: "c1_055",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "exam",
    image: "assets/c1_dethi_d7.png",
    question: "Cho đồ thị Đề thi D23 (Đề 7 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to A(1), S\\to B(5); A\\to B(2), A\\to C(3), A\\to D(4); B\\to C(4), B\\to D(3), B\\to E(2); C\\to F(5); D\\to E(6), D\\to G(3); E\\to G(1); F\\to G(5)$.\n- Heuristic: $h(S)=8, h(A)=7, h(B)=6, h(C)=7, h(D)=4, h(E)=2, h(F)=3, h(G)=0$.\nĐường đi do $A^*$ tìm được có tổng chi phí bằng bao nhiêu?",
    options: [
      "$6$ (theo đường $S \\to A \\to B \\to E \\to G$)",
      "$8$ (theo đường $S \\to A \\to D \\to G$)",
      "$9$ (theo đường $S \\to B \\to E \\to G$)",
      "$17$ (theo đường $S \\to A \\to B \\to C \\to F \\to G$)"
    ],
    correctAnswers: [0],
    explanation: "Mở $S$: $A(1+7=8), B(5+6=11)$. Mở $A(8)$: cập nhật $B(3+6=9)$, sinh $C(4+7=11), D(5+4=9)$. Mở $B(9)$ (ưu tiên chữ cái với $D(9)$): sinh $E(5+2=7)$ (và $C,D$ không tốt hơn). Mở $E(7)$: sinh $G(6+0=6)$. Mở $G(6)$ -> kết thúc với $S\\to A\\to B\\to E\\to G$, chi phí $1+2+2+1 = 6$."
  },
  {
    id: "c1_056",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/c1_dethi_d8.png",
    question: "Cho đồ thị Đề thi D23 (Đề 8 - Câu 1): $S$ xuất phát, $G$ đích.\n- Cung: $S\\to a(6), S\\to b(6); a\\to c(6); b\\to c(5), b\\to d(1); c\\to e(8), c\\to h(5); d\\to f(5); e\\to f(6), e\\to h(1); f\\to G(6); h\\to G(8)$.\n- Heuristic: $h(S)=8, h(a)=8, h(b)=10, h(c)=3, h(d)=2, h(e)=9, h(f)=1, h(h)=7, h(G)=0$.\nĐường đi tối ưu do thuật toán $A^*$ tìm được là gì?",
    options: [
      "$S \\to b \\to d \\to f \\to G$, tổng chi phí $18$",
      "$S \\to b \\to c \\to h \\to G$, tổng chi phí $24$",
      "$S \\to a \\to c \\to h \\to G$, tổng chi phí $25$",
      "$S \\to b \\to d \\to f \\to e \\to G$, không tồn tại"
    ],
    correctAnswers: [0],
    explanation: "Mở $S$: $a(14), b(16)$. Mở $a(14)$: $c(12+3=15)$. Mở $c(15)$: $e(20+9=29), h(17+7=24)$. Mở $b(16)$: $d(7+2=9)$ và cập nhật lại $c(11+3=14)$. Mở $d(9)$: $f(12+1=13)$. Mở $f(13)$: $G(18+0=18)$. Tiếp theo mở $c(14)$ ($h$ có $g=16<17$, $f(h)=23$). Cuối cùng mở $G(18)$ -> đường đi tối ưu $S\\to b\\to d\\to f\\to G$, chi phí $18$."
  },
  {
    id: "c1_057",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "easy",
    source: "slide",
    question: "Cho cây tìm kiếm phân nhánh đều với độ rẽ nhánh $b = 3$ và lời giải nằm ở độ sâu $d = 4$. Số lượng nút tối đa mà thuật toán **BFS** phải sinh ra trong trường hợp xấu nhất (theo công thức $1 + b + b^2 + \\dots + b^d$ trong slide) là bao nhiêu?",
    options: [
      "$121$",
      "$81$",
      "$40$",
      "$243$"
    ],
    correctAnswers: [0],
    explanation: "Áp dụng công thức trang 24: $1 + 3 + 3^2 + 3^3 + 3^4 = 1 + 3 + 9 + 27 + 81 = 121$ nút. $81 = 3^4$ chỉ là số nút ở tầng lá độ sâu 4; $40$ thiếu tầng 4; $243 = 3^5$."
  },
  {
    id: "c1_058",
    chapter: "1",
    type: "single",
    category: "exercise",
    difficulty: "medium",
    source: "slide",
    question: "Giả sử một đồ thị có cây tìm kiếm đều với độ rẽ nhánh $b = 10$ và đích nằm ở độ sâu $d = 6$. Nếu dùng **Tìm kiếm theo hai hướng (BFS hai phía)** thì bậc số nút cần mở rộng $b^{d/2}$ (mỗi phía) so với BFS một hướng $b^d$ giảm đi bao nhiêu lần?",
    options: [
      "Giảm $10^3 = 1.000$ lần ($10^3$ so với $10^6$)",
      "Giảm $2$ lần ($500.000$ so với $10^6$)",
      "Giảm $10$ lần ($10^5$ so với $10^6$)",
      "Giảm $10^4 = 10.000$ lần"
    ],
    correctAnswers: [0],
    explanation: "Theo slide trang 42, độ phức tạp tính toán của tìm kiếm hai hướng là $O(b^{d/2})$ (cụ thể mỗi cây mở rộng tới độ sâu $d/2 = 3$, khoảng $10^3$), so với $10^6$ của BFS một hướng thì giảm $10^6 / 10^3 = 10^3 = 1.000$ lần (xét theo bậc lũy thừa $b^{d/2}$)."
  },
  {
    id: "c1_059",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/gen_c1_059.png",
    question: "Xét đồ thị có hướng gồm 4 đỉnh $S, A, B, G$ với các cung $S\\to A(1), S\\to B(4), A\\to B(2), B\\to G(3)$. Cho $h(G)=0, h(B)=3, h(A)=4$. Khi chạy **$A^*$**, những phát biểu nào sau đây ĐÚNG?",
    options: [
      "Giá trị thực tế $h^*(A) = 5$ và $h^*(B) = 3$, nên nếu $h(S) \\le 6$ thì $h$ chấp nhận được",
      "Với $h(A)=4, h(B)=3$, $A^*$ mở rộng $S$, sau đó mở $A$ ($f(A)=5 < f(B)=7$)",
      "Khi mở rộng $A$, $g(B)$ được cập nhật từ $4$ xuống $3$ ($S\\to A\\to B$) với $f(B) = 3 + 3 = 6$",
      "Nếu thay đổi $h(A) = 7$ (khi đó không chấp nhận được), $A^*$ vẫn chọn $A$ trước $B$ và cho ra đường đi $S\\to A\\to B\\to G$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Đường ngắn nhất tới $G$: từ $B$ là $3$; từ $A$ là $A\\to B\\to G = 5$; từ $S$ là $S\\to A\\to B\\to G = 6$. Do đó $h$ chấp nhận được khi $h(S)\\le 6$. Ban đầu $f(A)=1+4=5 < f(B)=4+3=7$, mở $A$ cập nhật $B$ xuống $g=3, f=6$, rồi tới $G$ ($g=6$). Nếu đổi $h(A)=7$ thì $f(A)=1+7=8 > f(B)=7$, khi đó $A^*$ sẽ mở $B$ trước rồi mở $G$ ($f=4+3=7 < 8$), trả về đường đi không tối ưu $S\\to B\\to G$ (chi phí $7$), nên [[OPT:3]] sai!"
  },
  {
    id: "c1_060",
    chapter: "1",
    type: "multiple",
    category: "exercise",
    difficulty: "hard",
    source: "exam",
    image: "assets/gen_c1_060.png",
    question: "Cho đồ thị có hướng: $S\\to A(2), S\\to B(5); A\\to C(2), A\\to D(4); B\\to G(1); C\\to G(3); D\\to G(1)$. Giá trị $h$: $S(5), A(3), B(1), C(3), D(1), G(0)$. Hãy chọn các khẳng định ĐÚNG về kết quả khi chạy **UCS**, **Greedy** và **$A^*$** trên đồ thị này:",
    options: [
      "Độ dài đường đi tối ưu từ $S$ tới $G$ là $6$ (qua $S\\to B\\to G$)",
      "Thuật toán Greedy chọn nhánh $S\\to B\\to G$ (vì $h(B)=1 < h(A)=3$) và đạt chi phí $6$",
      "Thuật toán $A^*$ mở $A(2+3=5)$ trước $B(5+1=6)$, nhưng vẫn tìm ra đường đi tối ưu $S\\to B\\to G$ chi phí $6$",
      "Hàm $h$ đã cho KHÔNG chấp nhận được vì $h(A) = 3$ lớn hơn $h^*(A) = 5$"
    ],
    correctAnswers: [0, 1, 2],
    explanation: "Kiểm tra chi phí các đường từ $S$ tới $G$: $S\\to B\\to G = 6$; $S\\to A\\to C\\to G = 7$; $S\\to A\\to D\\to G = 7$. Vậy $h^*(S)=6, h^*(A)=5, h^*(B)=1, h^*(C)=3, h^*(D)=1, h^*(G)=0 \\implies h(n) \\le h^*(n)$ mọi nút (chấp nhận được, [[OPT:3]] sai vì $3 < 5$). Greedy mở $S \\to B(h=1) \\to G(0)$ đạt $6$. $A^*$ mở $S$: $A(5), B(6)$ -> mở $A(5)$: $C(4+3=7), D(6+1=7)$ -> mở $B(6)$: $G(6+0=6)$ -> mở $G(6)$ đạt $6$."
  }
];
