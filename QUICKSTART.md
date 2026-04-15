# 🚀 Quick Start Guide

## Cách chạy UI

### Bước 1: Mở Terminal/Command Prompt
Tại thư mục `Desktop\EXP`

### Bước 2: Chạy local server

**Nếu dùng Python:**
```bash
python -m http.server 8000
```

**Nếu dùng Node.js:**
```bash
npx http-server
```

**Nếu dùng PowerShell (Windows):**
```powershell
cd "c:\Users\Thanh Vu\OneDrive - Hanoi University of Science and Technology\Desktop\EXP"
python -m http.server 8000
```

### Bước 3: Truy cập trong trình duyệt
```
http://localhost:8000
```

## Cách dùng UI

### 1. Nhập mô tả thí nghiệm
- Điền vào ô text: "Mô tả thí nghiệm của bạn"
- Ví dụ: 
  - "Mô phỏng con lắc bị nam châm đẩy"
  - "Tôi muốn thấy hiệu ứng nhiễm điện"
  - "Mô phỏng đun nước sôi"

### 2. Bấm nút "Phân tích 🤖"
- Hệ thống sẽ:
  - Hiển thị animation robot suy luận 
  - Tìm thí nghiệm phù hợp
  - Tự động load prompt máy

### 3. Chỉnh sửa hoặc để nguyên
- Nếu muốn sửa: chỉnh sửa text area
- Nếu không: bỏ qua
- Bấm "Đặt lại 🔄" để quay lại prompt gốc

### 4. Bấm "Chạy mô phỏng 🚀"
- Hệ thống sẽ:
  - Hiển thị animation thinking
  - Chạy file .js tương ứng
  - Hiển thị mô phỏng trực tiếp

## Các thí nghiệm có sẵn

| # | Tên | Từ khóa | File |
|---|-----|---------|------|
| 1 | Lực không tiếp xúc | "lực không tiếp xúc", "nam châm", "con lắc" | sketch.js |
| 2 | Vật nhiễm điện | "nhiễm điện", "cọ xát", "đũa" | sketch1.js |
| 3 | Đun sôi | "đun sôi", "nước sôi", "nhiệt độ" | sketch2.js |

## Troubleshooting

### Canvas không hiển thị?
- Kiểm tra browser console: F12 > Console
- Kiểm tra có lỗi đỏ không

### Mô tả không được nhận diện?
- Cố gắng dùng các từ khóa trên
- Hoặc để prompt trống để tùy chỉnh

### Server không chạy?
- Chắc chắn Python/Node.js đã cài
- Thử port khác: `python -m http.server 9000`

## File cấu trúc

```
EXP/
├── index.html           (▶️ mở file này)
├── styles.css           (🎨 styling)
├── app.js               (⚙️ logic chính)
├── config.js            (📋 dữ liệu)
├── sketch-wrapper.js    (🔧 p5.js wrapper)
├── sketch.js            (🌀 Experiment 1)
├── sketch1.js           (⚡ Experiment 2)
├── sketch2.js           (🔥 Experiment 3)
├── script.md            (📝 prompts)
└── README.md            (📚 docs)
```

## Ghi chú

- ✅ Tất cả code đã được test
- ✅ Không có CORS issues nếu chạy local server
- ✅ Responsive dành cho tablet/mobile
- ✅ Thân thiện với học sinh cấp 2
