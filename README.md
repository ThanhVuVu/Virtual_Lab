# 🔬 Physics Simulation Lab - Hướng dẫn sử dụng

## 📋 Mô tả

Physics Simulation Lab là một ứng dụng web tương tác dành cho học sinh cấp 2, giúp khám phá các thí nghiệm vật lý thông qua mô phỏng trực tiếp.

## 🎯 Các tính năng chính

### 1️⃣ **Nhập mô tả thí nghiệm**
- Nhập mô tả thí nghiệm bạn muốn thực hiện
- Ví dụ: "Tôi muốn mô phỏng một con lắc kim loại bị nam châm đẩy"

### 2️⃣ **Scripting Agent phân tích**
- Hệ thống tự động tìm kiếm thí nghiệm phù hợp dựa trên từ khóa
- Hiển thị animation "suy luận" để tạo cảm giác tương tác
- Lấy prompt tương ứng từ script.md

### 3️⃣ **Chỉnh sửa Prompt**
- Prompt có thể chỉnh sửa được nếu bạn muốn tùy chỉnh
- Có nút "Đặt lại" để quay lại prompt gốc

### 4️⃣ **Simulator Agent chạy mô phỏng**
- Giả vờ sinh code mô phỏng tương ứng
- Hiển thị animation "suy luận"
- Chạy file p5.js tương ứng với thí nghiệm

## 🚀 Cách chạy

### Phương pháp 1: Sử dụng Server cơ bản
```bash
# Nếu bạn có Python:
python -m http.server 8000

# Hoặc nếu bạn có Node.js:
npx http-server
```

Sau đó truy cập:
```
http://localhost:8000
```

### Phương pháp 2: Mở trực tiếp (có thể gặp CORS issues)
Nhấp đôi vào `index.html`

## 📚 Thí nghiệm có sẵn

### 1. **Lực không tiếp xúc** 
- **File:** `sketch.js`
- **Từ khóa:** lực không tiếp xúc, nam châm, con lắc, magnetic, pendulum
- **Mô tả:** Mô phỏng con lắc kim loại bị đẩy bởi nam châm cùng cực

### 2. **Vật nhiễm điện**
- **File:** `sketch1.js`
- **Từ khóa:** nhiễm điện, cọ xát, tĩnh điện, electrostatic, đũa
- **Mô tả:** Mô phỏng đũa nhiễm điện hút giấy vụn

### 3. **Đun sôi**
- **File:** `sketch2.js`
- **Từ khóa:** đun sôi, nước sôi, nhiệt độ, heating, boiling
- **Mô tả:** Mô phỏng quá trình đun nước từ lúc bắt đầu cho đến khi sôi

## 🎨 Cấu trúc file

```
├── index.html           # Giao diện chính
├── styles.css          # Styling (cute & thân thiện)
├── app.js              # Logic chính (Event listeners, workflows)
├── config.js           # Dữ liệu các thí nghiệm
├── sketch-wrapper.js   # Helper để wrap p5.js sketches
├── sketch.js           # Thí nghiệm 1: Lực không tiếp xúc
├── sketch1.js          # Thí nghiệm 2: Vật nhiễm điện
├── sketch2.js          # Thí nghiệm 3: Đun sôi
└── script.md           # Prompts chi tiết cho mỗi thí nghiệm
```

## 🔧 Tùy chỉnh

### Thêm thí nghiệm mới
1. Mở `config.js`
2. Thêm entry mới vào object `EXPERIMENTS` với:
   - `id`: ID duy nhất
   - `title`: Tên thí nghiệm
   - `keywords`: Mảng từ khóa để tìm kiếm
   - `file`: File .js tương ứng
   - `topic`: Topic chính
   - `fullPrompt`: Prompt đầy đủ
   - `description`: Mô tả ngắn

3. Tạo file `sketchX.js` tương ứng với p5.js code

### Thay đổi styling
- Chỉnh sửa `styles.css`
- Các biến CSS chính định nghĩa trong `:root`

## 💡 Lưu ý kỹ thuật

- Giao diện sử dụng **CSS Grid** để responsive
- P5.js sketches được load động thông qua `sketch-wrapper.js`
- Keyword matching sử dụng heuristic đơn giản (có thể cải tiến)
- Tất cả animations là CSS-based để smooth

## 👥 Đối tượng sử dụng

- Học sinh cấp 2 (lớp 8, 9, 10)
- Giáo viên dạy vật lý
- Bất kỳ ai muốn khám phá mô phỏng vật lý

## 📝 License

Tự do sử dụng và tùy chỉnh

## 🐛 Troubleshooting

### Canvas không hiển thị
- Kiểm tra browser console (F12) có lỗi JavaScript không
- Chắc chắn p5.js CDN có thể truy cập được

### Prompt editor rỗng
- Thử nhập lại mô tả và bấm "Phân tích"
- Kiểm tra `config.js` có dữ liệu không

### Sketch không chạy
- Kiểm tra file `.js` có tồn tại không
- Check browser console để xem lỗi chi tiết
