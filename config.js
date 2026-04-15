// Configuration for experiments
const EXPERIMENTS = {
    '1': {
        id: '1',
        title: 'Lực không tiếp xúc',
        keywords: ['lực không tiếp xúc', 'nam châm', 'con lắc', 'magnetic', 'pendulum', 'repelling force'],
        file: 'sketch.js',
        topic: 'Lực không tiếp xúc',
        fullPrompt: `Role:
Bạn là một lập trình viên chuyên về p5.js và mô phỏng vật lý 2D.

Task:
Viết code p5.js để mô phỏng một quả bóng kim loại (con lắc) được treo bằng một sợi dây vào một điểm cố định. Có một nam châm di chuyển theo chuột, khi đưa nam châm lại gần, quả bóng sẽ bị đẩy ra xa do lực từ cùng cực. Sử dụng vector (createVector) để tính toán lực và chuyển động.

Yêu cầu chi tiết:

1. **Canvas & Môi trường:**
   - Toàn màn hình (windowWidth, windowHeight)
   - Nền màu tối, các thực thể có màu sắc tương phản
   - Hệ số ma sát (damping) khoảng 0.98 để chuyển động dừng lại tự nhiên

2. **Hệ thống Con lắc (Pendulum):**
   - Điểm treo: Cố định tại giữa phía trên màn hình (width/2, 100)
   - Quả bóng: Hình tròn, đường kính 40px
   - Sợi dây: Vẽ một đường thẳng từ điểm treo đến quả bóng
   - Vật lý: Sử dụng công thức lực căng dây kết hợp với gravity (0.5). Vị trí quả bóng luôn cách điểm treo một khoảng không đổi L

3. **Nam châm (Magnet):**
   - Vẽ một hình chữ nhật có hai màu (Đỏ - cực Bắc, Xanh - cực Nam) di chuyển theo vị trí con trỏ chuột (mouseX, mouseY)
   - Ghi chú rõ chữ "N" và "S" trên hai nửa nam châm

4. **Tương tác lực từ (Magnetic Force):**
   - Sử dụng vector để tính khoảng cách giữa nam châm và quả bóng
   - Nếu khoảng cách nhỏ hơn một ngưỡng nhất định (ví dụ: 250px), tính toán một lực đẩy (repelling force) có hướng từ cực nam châm gần nhất hướng về quả bóng
   - Cường độ lực đẩy tỉ lệ nghịch với khoảng cách để tăng độ chân thực

5. **Cập nhật vật lý mỗi frame:**
   - Tính toán gia tốc từ tổng các lực: Trọng lực, Lực từ, và Lực căng dây (ràng buộc độ dài dây)
   - velocity += acceleration
   - velocity *= damping
   - position += velocity

6. **Điều khiển:**
   - Nhấn phím bất kỳ để reset trạng thái quả bóng về vị trí cân bằng ban đầu

Output format:
- Trả về duy nhất code JavaScript hoàn chỉnh chạy được trong p5.js
- Không giải thích, không thêm text ngoài code

Mục tiêu:
Mô phỏng phải thể hiện được sự giằng co giữa trọng lực (kéo bóng về vị trí cân bằng) và lực từ (đẩy bóng đi). Chuyển động của sợi dây và quả bóng phải mượt mà, tuân thủ logic của con lắc đơn.`,
        description: 'Mô phỏng con lắc kim loại bị đẩy bởi nam châm với lực cùng cực'
    },
    '2': {
        id: '2',
        title: 'Vật nhiễm điện',
        keywords: ['nhiễm điện', 'cọ xát', 'tĩnh điện', 'electrostatic', 'rod', 'paper pieces', 'đũa'],
        file: 'sketch1.js',
        topic: 'Vật nhiễm điện',
        fullPrompt: `Role:
Bạn là một lập trình viên chuyên về p5.js và mô phỏng vật lý 2D.

Task:
Viết code p5.js để mô phỏng thí nghiệm vật lý về nhiễm điện do cọ xát: một chiếc đũa (nhựa hoặc thủy tinh) sau khi cọ xát có thể hút các mẩu giấy vụn. Sử dụng vector (createVector) để mô phỏng lực hút tĩnh điện và chuyển động của các mẩu giấy.

Yêu cầu chi tiết:

1. **Canvas & Môi trường:**
   - Toàn màn hình (windowWidth, windowHeight)
   - Nền màu sáng (giống bàn thí nghiệm)
   - Các vật thể rõ ràng, dễ quan sát
   - Hệ số ma sát (damping) khoảng 0.95–0.98 để chuyển động dừng tự nhiên

2. **Đũa (Rod):**
   - Vẽ một thanh dài (line hoặc rectangle) đại diện cho đũa
   - Đũa di chuyển theo chuột (mouseX, mouseY)
   - Có 2 trạng thái:
     - Chưa cọ xát → không có lực hút
     - Đã cọ xát → có điện tích → hút giấy
   - Nhấn phím SPACE để "cọ xát" và bật/tắt trạng thái nhiễm điện

3. **Mẩu giấy vụn (Paper pieces):**
   - Nhiều hạt nhỏ (10–30 hạt), hình tròn hoặc hình vuông
   - Ban đầu nằm rải rác trên mặt bàn
   - Mỗi hạt có:
     - position (vector)
     - velocity
     - acceleration

4. **Lực tĩnh điện (Electrostatic Force):**
   - Chỉ hoạt động khi đũa đã được cọ xát
   - Với mỗi mẩu giấy:
     - Tính vector từ giấy → đũa
     - Nếu khoảng cách < ngưỡng (ví dụ: 150–200px), tạo lực hút:
       - Hướng: về phía đũa
       - Độ lớn: tỉ lệ nghịch với khoảng cách để tăng độ chân thực
   - Có thể thêm nhiễu nhỏ để chuyển động tự nhiên hơn

5. **Cập nhật vật lý mỗi frame:**
   - acceleration = tổng lực
   - velocity += acceleration
   - velocity *= damping
   - position += velocity

6. **Hiển thị:**
   - Vẽ đũa và các mẩu giấy
   - Khi giấy bị hút, chuyển động phải mượt và tự nhiên
   - Có thể đổi màu nhẹ khi giấy đang bị hút

7. **Điều khiển:**
   - SPACE: bật/tắt trạng thái cọ xát (nhiễm điện)
   - R: reset vị trí các mẩu giấy

Output format:
- Trả về duy nhất code JavaScript hoàn chỉnh chạy được trong p5.js
- Không giải thích, không thêm text ngoài code

Mục tiêu:
Mô phỏng phải thể hiện rõ:
- Khi chưa cọ xát → không có hiện tượng
- Khi cọ xát → đũa hút giấy vụn
- Chuyển động của giấy phải tự nhiên, giống thí nghiệm thật`,
        description: 'Mô phỏng đũa nhiễm điện hút giấy vụn thông qua lực tĩnh điện'
    },
    '3': {
        id: '3',
        title: 'Đun sôi',
        keywords: ['đun sôi', 'nước sôi', 'nhiệt độ', 'heating', 'boiling', 'thermometer', '100°C'],
        file: 'sketch2.js',
        topic: 'Đun sôi',
        fullPrompt: `Role:
Bạn là một lập trình viên chuyên về p5.js và mô phỏng vật lý 2D.

Task:
Viết code p5.js để mô phỏng thí nghiệm đun nước và theo dõi nhiệt độ khi nước sôi: một cốc nước được đun bằng đèn cồn, có nhiệt kế cắm trong cốc, và nhiệt độ nước tăng dần cho đến khi đạt 100°C thì giữ gần như không đổi trong lúc nước tiếp tục sôi.

Yêu cầu chi tiết:

1. **Canvas & Môi trường:**
   - Toàn màn hình (windowWidth, windowHeight)
   - Nền sáng, giống mặt bàn thí nghiệm
   - Bố cục giống hình: giá đỡ, cốc thủy tinh, nhiệt kế, bếp đun/đèn cồn bên dưới
   - Có thể thêm vài chi tiết như chân giá đỡ, lửa, hơi nước để mô phỏng trực quan

2. **Cốc nước và nhiệt kế:**
   - Vẽ một cốc thủy tinh chứa nước
   - Nhiệt kế đặt trong cốc, có vạch chia nhiệt độ rõ ràng
   - Mức nước và mực thủy ngân/độ cao cột nhiệt kế phải thay đổi theo nhiệt độ nước
   - Hiển thị số nhiệt độ hiện tại (°C)

3. **Mô phỏng quá trình đun:**
   - Có một biến nhiệt độ nước ban đầu, ví dụ 25°C
   - Khi bật đun, nhiệt độ tăng dần theo thời gian
   - Trước khi đạt 100°C: nhiệt độ tăng đều theo tốc độ phụ thuộc vào cường độ đun
   - Khi đạt 100°C: nhiệt độ không tăng thêm đáng kể dù vẫn tiếp tục đun
   - Phần nhiệt nhận thêm sau khi sôi được chuyển thành quá trình bay hơi/hoá hơi, thể hiện bằng hơi nước hoặc bọt khí

4. **Hiển thị hiện tượng:**
   - Khi nước chưa sôi: nhiệt độ tăng dần, mặt nước yên tĩnh hoặc rung nhẹ
   - Khi nước bắt đầu sôi: xuất hiện bọt khí, hơi nước bốc lên
   - Khi nước đã sôi: nhiệt độ giữ gần 100°C, nhưng hiệu ứng sôi vẫn tiếp diễn
   - Có thể thêm một đồ thị nhỏ biểu diễn nhiệt độ theo thời gian

5. **Điều khiển:**
   - Có nút hoặc phím để bật/tắt đun
   - Có nút reset để đưa hệ thống về trạng thái ban đầu
   - Có thể điều chỉnh cường độ đun bằng slider để mô phỏng đun mạnh/yếu

6. **Logic vật lý đơn giản:**
   - Dùng biến time hoặc heatInput để mô phỏng quá trình nhận nhiệt
   - Nếu temperature < 100:
     - temperature += heatingRate * heatPower
   - Nếu temperature >= 100:
     - temperature = 100
     - phần nhiệt tiếp tục nhận được dùng để tăng mức bay hơi / số lượng bọt khí / hơi nước
   - Làm chuyển động và thay đổi mượt, trực quan, dễ quan sát

7. **Output format:**
   - Trả về duy nhất code JavaScript hoàn chỉnh chạy được trong p5.js
   - Không giải thích, không thêm text ngoài code

Mục tiêu:
Mô phỏng phải thể hiện rõ hai ý:
- Từ lúc bắt đầu đun đến khi nước bắt đầu sôi thì nhiệt độ tăng dần
- Khi nước đã sôi thì nhiệt độ gần như không tăng nữa dù vẫn tiếp tục đun, vì nhiệt nhận thêm dùng cho quá trình hoá hơi`,
        description: 'Mô phỏng quá trình đun nước từ lúc bắt đầu cho đến khi sôi'
    }
};

// Helper function to find matching experiments
function findExperimentByKeywords(input) {
    const inputLower = input.toLowerCase();
    let bestMatch = null;
    let bestScore = 0;

    for (const [key, exp] of Object.entries(EXPERIMENTS)) {
        let score = 0;
        
        // Check keywords
        exp.keywords.forEach(keyword => {
            if (inputLower.includes(keyword)) {
                score += 2;
            }
        });

        // Check title
        if (inputLower.includes(exp.title.toLowerCase())) {
            score += 3;
        }

        // Check topic
        if (inputLower.includes(exp.topic.toLowerCase())) {
            score += 3;
        }

        if (score > bestScore) {
            bestScore = score;
            bestMatch = exp;
        }
    }

    return bestMatch || null;
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EXPERIMENTS, findExperimentByKeywords };
}
