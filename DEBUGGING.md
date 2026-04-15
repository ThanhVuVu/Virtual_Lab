# 🐛 Debugging Guide - Fixing Canvas Display Issues

## Vấn đề: Canvas không hiển thị trong mô phỏng

### Nguyên nhân
- Canvas được tạo với kích thước toàn màn hình (windowWidth, windowHeight) 
- Container chỉ có kích thước nhỏ (~600x500px)
- Canvas bị "cắt" hoặc không hiển thị đúng

### Giải pháp đã áp dụng ✅

**1. Sửa sketch-wrapper.js**
- Pass `containerWidth, containerHeight` vào `loadSketch()`
- Override `window.createCanvas` để dùng container size
- Restore original functions sau khi p5.js khởi tạo

**2. Sửa app.js**
- Tính chính xác kích thước .canvas-container
- Thêm delay để đợi layout finalize
- Log console để debugging

**3. Xoá windowResized handlers**
- Xoá khỏi sketch1.js (sẽ cause infinite resize loops)
- Xoá khỏi sketch2.js

**4. Sửa p5.js UI elements**
- Comment out createUI() in sketch2.js
- Disable createButton/createSlider (bị vị trí sai trong container)
- Thêm keyboard controls (SPACE để toggle heating)

**5. CSS Updates**
- Thêm `#p5-container canvas { display: block; }` 
- Set wrapper div `overflow: auto` để scroll nếu cần

## Cách test

### 1. Mở Browser DevTools (F12)
### 2. Kiểm tra Console
```
- Tìm log: "Loading sketch: sketch1.js with size XXXxYYY"
- Kiểm tra kích thước có hợp lý không (~600x500)
```

### 3. Kiểm tra Network
```
- Chắc chắn p5.js CDN load thành công
- Chắc chắn sketch.js, sketch1.js, sketch2.js load đúng
```

### 4. Kiểm tra Elements
```
- F12 > Elements
- Tìm #p5-container
- Canvas element có render không?
- Canvas size là bao nhiêu?
```

## Nếu vẫn không hoạt động

### Option 1: Hard Refresh
```
Ctrl + Shift + Delete (Windows)
hoặc
Cmd + Shift + Delete (Mac)
```

### Option 2: Xoá Browser Cache
- Chrome > Settings > Privacy > Clear browsing data
- Reload page

### Option 3: Sửa manual canvas size
Thêm vào sketch.js ngay sau `setup()`:
```javascript
function setup() {
  let w = min(600, windowWidth - 40);
  let h = min(500, windowHeight - 200);
  createCanvas(w, h);
  // ... phần còn lại
}
```

### Option 4: Dùng localhost port khác
```bash
python -m http.server 9000
# Visit: http://localhost:9000
```

## Files đã sửa

| File | Sửa gì |
|------|--------|
| app.js | +containerWidth/Height calculation |
| sketch-wrapper.js | +Proper dimension override |
| sketch.js | ✓ (No changes needed) |
| sketch1.js | - windowResized() handler |
| sketch2.js | - createUI(), - windowResized(), + keyPressed() |
| styles.css | + canvas overflow handling |

## Check list ✅

- [ ] Python/Node.js server đang chạy
- [ ] Browser DevTools Console không có lỗi đỏ
- [ ] Canvas element có render trong HTML
- [ ] p5.js CDN load successfully
- [ ] Sketch file load successfully
- [ ] Container size tính toán đúng

## Liên hệ support

Nếu vẫn không hoạt động:
1. Check console errors (F12 > Console)
2. Copy error message
3. Kiểm tra file path có đúng không
4. Thử với sketch file khác xem có issue chung hay riêng
