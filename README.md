# Ôn tập Nhập môn Trí tuệ Nhân tạo (Web Quiz)

Ứng dụng Web Quiz tĩnh (HTML/CSS/JavaScript thuần) phục vụ ôn tập và thi thử môn **Nhập môn Trí tuệ Nhân tạo**, hỗ trợ chạy cục bộ (`http://localhost` hoặc `https://viethoan225.github.io/test-practice/`) và deploy trực tiếp lên **GitHub Pages**.

## Tính năng chính

- **Ngân hàng 240 câu hỏi (5 phần)** được trích xuất và chuyển hóa từ slide bài giảng và đề thi:
  - **Chương 1 (`data/nmai/chuong1.js` — 60 câu):** Giải quyết vấn đề bằng tìm kiếm (BFS, UCS, DFS, IDS, Tìm kiếm hai hướng, Greedy, $A^*$, $IDA^*$, Heuristic).
  - **Chương 2A (`data/nmai/chuong2a.js` — 35 câu):** Logic mệnh đề (Cú pháp, Ngữ nghĩa, Bảng chân lý, Luật De Morgan, CNF, Quy tắc suy diễn & Phép giải).
  - **Chương 2B (`data/nmai/chuong2b.js` — 45 câu):** Logic vị từ (Lượng từ $\forall/\exists$, Dịch câu, Phép thế & Hợp nhất MGU, Suy diễn tiến/lùi, Chuẩn hóa CNF/Skolem 9 bước & Phản chứng).
  - **Chương 3 (`data/nmai/chuong3.js` — 50 câu):** Suy diễn xác suất & Mạng Bayes (Quy tắc Bayes, Chuẩn hóa, Mạng Bayes, d-phân cách, Polytree, Lấy mẫu).
  - **Chương 4 (`data/nmai/chuong4.js` — 50 câu):** Học máy (Cây quyết định ID3/C4.5, Overfitting, Naive Bayes & Laplace/Gaussian, k-NN).
- **Hình ảnh minh họa & Lightbox phóng to:** 39 sơ đồ đồ thị tìm đường, cây suy diễn, mạng Bayes và không gian 2D k-NN trong `assets/`, hỗ trợ bấm vào ảnh để phóng to trong modal.
- **Thiết lập đề linh hoạt:**
  - Chọn hình thức **Luyện tập** (chấm từng câu qua nút **Xác nhận**) hoặc **Thi thử** (tính giờ, nộp bài).
  - Chọn **Chế độ duyệt đề**: *Theo thứ tự* hoặc *Ngẫu nhiên*.
  - Chọn nhanh số lượng câu: `25` | `50` | `100` | `Tất cả` | `Theo chương` (cho phép tích chọn 1 hoặc gộp nhiều chương cùng lúc).
  - **2 công tắc xáo trộn độc lập:** *Xáo thứ tự câu hỏi* và *Xáo thứ tự đáp án* (tự động cập nhật lại chỉ số đáp án đúng).
- **Hỗ trợ đa dạng 2–5 phương án & Multiple-choice:**
  - Hỗ trợ câu 2 lựa chọn (Đúng/Sai), 4 lựa chọn và 5 lựa chọn.
  - Câu nhiều đáp án hiển thị badge chính xác (ví dụ `Chọn 2 đáp án`, `Chọn 3 đáp án`), chỉ chấm điểm khi bấm **Xác nhận** và chỉ tính **Đúng** khi chọn đủ đáp án đúng, không chọn thừa đáp án sai.
- **Tiện ích & Review sau bài làm:**
  - Chuyển đổi **Light / Dark mode** ở thanh điều hướng trên cùng.
  - Bảng lưới câu hỏi (**Question Palette**) & Đánh dấu câu hỏi.
  - Phím tắt: `1–5` chọn/bỏ chọn phương án, `Enter` xác nhận / sang câu tiếp theo, `←` `→` chuyển câu.
  - Màn hình Review chi tiết: điểm thang 10, tỷ lệ đúng theo từng phần, bộ lọc **`Tất cả` | `Câu Đúng` | `Câu Sai`**, giải thích từng ý, nút **Làm lại các câu sai**, và lưu tiến độ tự động bằng `localStorage`.

## Cấu trúc thư mục

```text
.
├── index.html              # Giao diện chính & nạp KaTeX / Tailwind CDN
├── style.css               # Biến màu Light/Dark mode, dialog, layout
├── app.js                  # Logic quiz, setup đề, xáo đáp án, phím tắt, review
├── assets/                 # 39 hình ảnh sơ đồ (.png)
└── data/
    └── nmai/
        ├── chuong1.js      # 60 câu (chapter: "1")
        ├── chuong2a.js     # 35 câu (chapter: "2a")
        ├── chuong2b.js     # 45 câu (chapter: "2b")
        ├── chuong3.js      # 50 câu (chapter: "3")
        └── chuong4.js      # 50 câu (chapter: "4")
```

## Chạy thử trên máy (Local)

Chạy server HTTP cục bộ trong thư mục dự án:

```bash
python3 -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (hoặc mở trực tiếp `index.html` bằng trình duyệt).
