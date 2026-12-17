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
    },
    '4': {
        id: '4',
        title: 'Trộn dầu ăn với nước (Sự phân lớp chất lỏng)',
        keywords: ['dầu ăn', 'nước', 'phân lớp', 'trộn dầu', 'oil', 'water', 'density', 'immiscible', 'buoyancy', 'particles'],
        file: 'sketch3.js',
        topic: 'Hỗn hợp không đồng nhất',
        description: 'Mô phỏng sự phân lớp giữa dầu và nước do khác biệt khối lượng riêng',
        fullPrompt: `Role: Bạn là một lập trình viên chuyên về p5.js và mô phỏng hệ thống hạt (particle system).\n\nTask: Viết code p5.js mô phỏng việc đổ dầu vào nước. Ban đầu các hạt dầu và nước trộn lẫn (do bị khuấy), sau đó dầu sẽ dần nổi lên trên và tách lớp rõ rệt do khối lượng riêng thấp hơn và tính không tan.\n\nYêu cầu chi tiết:\n\nMôi trường: Một cái cốc (container) hình chữ nhật giữa màn hình.\n\nHệ thống hạt: Tạo khoảng 200 hạt "nước" (màu xanh dương, trong suốt nhẹ) và 200 hạt "dầu" (màu vàng lục).\n\nÁp dụng lực đẩy Archimedes giả lập: Hạt dầu có gia tốc hướng lên, hạt nước có gia tốc hướng xuống.\n\nTương tác: Các hạt có va chạm cơ bản hoặc lực đẩy nhẹ để không chồng lấp hoàn toàn. Khi nhấn chuột (mouseIsPressed), giả lập động tác khuấy bằng cách thêm lực ngẫu nhiên (random force) khiến dầu và nước trộn lẫn vào nhau.\n\nTrạng thái: Khi buông chuột, các hạt dầu tự động tìm đường đi lên phía trên tạo thành một lớp màu vàng, nước ở dưới.`
    },
    '5': {
        id: '5',
        title: 'Đun nóng đường kính (Sự biến đổi hóa học)',
        keywords: ['đường kính', 'đun nóng', 'caramel', 'caramelization', 'sugar', 'melting', 'chemical change', 'heat'],
        file: 'sketch4.js',
        topic: 'Sự biến đổi trạng thái và hóa học',
        description: 'Mô phỏng quá trình biến đổi hóa học của đường khi đun nóng',
        fullPrompt: `Role: Bạn là một lập trình viên p5.js chuyên về hiệu ứng màu sắc và biến đổi trạng thái vật chất.\n\nTask: Mô phỏng quá trình đun nóng đường kính từ dạng tinh thể rắn màu trắng sang dạng lỏng màu nâu (caramel) và cuối cùng là cháy đen (carbon).\n\nYêu cầu chi tiết:\n\nThực thể: Một chiếc bát/thìa chứa các hạt tinh thể đường nhỏ màu trắng. Một ngọn lửa phía dưới có thể điều chỉnh độ nóng bằng khoảng cách chuột.\n\nLogic biến đổi: Sử dụng biến temperature. Khi chuột càng gần đáy bát, temperature tăng dần.\n\nGiai đoạn 1: temperature thấp, đường đứng yên.\nGiai đoạn 2: temperature trung bình, các hạt đường chuyển sang màu vàng/nâu và bắt đầu chảy (chuyển động giống chất lỏng - sử dụng lerpColor).\nGiai đoạn 3: temperature cao, đường chuyển sang màu đen và có các hạt khói (smoke particles) bay lên.\n\nHiệu ứng: Sử dụng noise() để làm ngọn lửa chuyển động sống động.`
    },
    '6': {
        id: '6',
        title: 'Oxygen duy trì sự cháy',
        keywords: ['oxygen', 'cháy', 'nến', 'combustion', 'candle', 'flame', 'gas concentration'],
        file: 'sketch5.js',
        topic: 'Sự cháy và nồng độ Oxygen',
        description: 'Mô phỏng ảnh hưởng của nồng độ Oxygen đến quá trình cháy',
        fullPrompt: `Role: Bạn là một lập trình viên p5.js chuyên về mô phỏng hóa học.\n\nTask: Mô phỏng một ngọn nến cháy trong một chiếc bình kín. Người dùng có thể điều chỉnh nồng độ Oxygen trong bình để quan sát ngọn lửa.\n\nYêu cầu chi tiết:\n\nThực thể: Một cây nến với ngọn lửa (vẽ bằng hệ thống hạt hoặc hình ellipse biến dạng). Một thanh trượt (slider) hoặc phím mũi tên để tăng/giảm nồng độ % Oxygen.\n\nLogic vật lý: Kích thước và độ sáng của ngọn lửa tỉ lệ thuận với nồng độ Oxygen.\n- Nếu Oxygen = 0, ngọn lửa tắt và hiện hiệu ứng khói xám.\n- Nếu Oxygen > 21% (không khí bình thường), ngọn lửa cháy mãnh liệt và sáng rực hơn.\n\nGiao diện: Hiển thị số liệu % Oxygen trực tiếp trên màn hình.`
    },
    '7': {
        id: '7',
        title: 'Tách Sulfur ra khỏi hỗn hợp Sulfur và nước (Lọc)',
        keywords: ['lọc', 'sulfur', 'tách chất', 'filtration', 'separation', 'phễu'],
        file: 'sketch6.js',
        topic: 'Phương pháp tách chất',
        description: 'Mô phỏng phương pháp lọc để tách chất rắn không tan khỏi dung dịch',
        fullPrompt: `Role: Bạn là một lập trình viên p5.js mô phỏng quy trình thí nghiệm phòng lab.\n\nTask: Mô phỏng quá trình lọc hỗn hợp Sulfur (lưu huỳnh) không tan trong nước qua phễu có giấy lọc.\n\nYêu cầu chi tiết:\n\nThiết lập: Một phễu đặt trên một bình tam giác.\n\nHành động: Người dùng nghiêng một chiếc cốc chứa hỗn hợp (nước xanh lá nhạt + các hạt sulfur màu vàng) đổ vào phễu.\n\nCơ chế lọc:\n- Chỉ có các phân tử "nước" (blue particles) đi xuyên qua phễu xuống bình dưới.\n- Các hạt "sulfur" (yellow particles) bị giữ lại trên bề mặt phễu (giấy lọc), tích tụ dần thành một lớp màu vàng.\n\nPhản hồi: Thông báo "Tách chất thành công" khi cốc rỗng.`
    },
    '8': {
        id: '8',
        title: 'Tách muối ăn ra khỏi dung dịch muối (Kết tinh)',
        keywords: ['muối', 'bay hơi', 'kết tinh', 'evaporation', 'salt', 'crystallization', 'tách muối'],
        file: 'sketch7.js',
        topic: 'Sự bay hơi và kết tinh',
        description: 'Mô phỏng quá trình kết tinh muối qua bay hơi dung dịch',
        fullPrompt: `Role: Bạn là một lập trình viên p5.js chuyên về mô phỏng tinh thể.\n\nTask: Mô phỏng quá trình đun dung dịch muối để nước bay hơi, để lại tinh thể muối màu trắng.\n\nYêu cầu chi tiết:\n\nThực thể: Một đĩa Petri chứa dung dịch trong suốt (có các "ion" muối ẩn bên trong). Ngọn lửa đèn cồn bên dưới.\n\nLogic:\n- Khi đun (giữ phím Space), mực nước trong đĩa giảm dần (bay hơi).\n- Khi mực nước giảm, các tinh thể muối (hình vuông nhỏ màu trắng) bắt đầu hiện rõ và cố định tại đáy đĩa.\n- Tốc độ nước bay hơi tỉ lệ thuận với cường độ lửa.\n\nHiệu ứng: Vẽ các hơi nước (steam) bay lên mờ ảo bằng alpha.`
    },
    '9': {
        id: '9',
        title: 'Tìm hiểu ma sát trượt',
        keywords: ['ma sát trượt', 'friction', 'sliding', 'surface', 'kéo', 'hộp'],
        file: 'sketch8.js',
        topic: 'Lực ma sát',
        description: 'Mô phỏng lực ma sát trượt trên các bề mặt khác nhau',
        fullPrompt: `Role: Bạn là một chuyên gia mô phỏng vật lý Newton trong p5.js.\n\nTask: Mô phỏng một khối gỗ bị kéo trên các bề mặt khác nhau (gỗ, đá, băng) để so sánh lực ma sát trượt.\n\nYêu cầu chi tiết:\n\nThực thể: Một khối hộp hình chữ nhật. Một sợi dây kéo gắn với con trỏ chuột.\n\nLogic ma sát:\n- Thiết lập các nút bấm để đổi bề mặt: ICE (friction = 0.01), WOOD (0.2), SAND (0.5).\n- Sử dụng công thức F_friction = μ · N.\n\nKhi kéo chuột, hiển thị một Vector lực kéo (màu đỏ) và Vector lực ma sát (màu xanh lá) ngược chiều.\n\nCảm giác: Người dùng phải cảm thấy "nặng" hơn (khối hộp di chuyển chậm hơn) khi ở bề mặt cát.`
    },
    '10': {
        id: '10',
        title: 'Tìm hiểu ma sát nghỉ',
        keywords: ['ma sát nghỉ', 'static friction', 'threshold', 'ngưỡng', 'đẩy', 'vật'],
        file: 'sketch9.js',
        topic: 'Lực ma sát nghỉ cực đại',
        description: 'Mô phỏng lực ma sát nghỉ và ngưỡng để vật bắt đầu chuyển động',
        fullPrompt: `Role: Bạn là một lập trình viên p5.js chuyên về mô phỏng tương tác lực.\n\nTask: Mô phỏng việc đẩy một vật nặng. Vật sẽ không di chuyển cho đến khi lực đẩy vượt qua ngưỡng ma sát nghỉ.\n\nYêu cầu chi tiết:\n\nCơ chế: Người dùng nhấn và giữ chuột vào vật để "đẩy". Khoảng cách kéo chuột càng xa, lực đẩy F càng lớn.\n\nHiển thị thanh bar biểu diễn "Lực đang tác động" và một vạch đỏ biểu diễn "Ngưỡng ma sát nghỉ".\n\nChuyển động:\n- Nếu F < Threshold: Vật rung nhẹ nhưng không thay đổi tọa độ x.\n- Nếu F > Threshold: Vật bắt đầu trượt và ma sát chuyển sang ma sát trượt (nhỏ hơn ma sát nghỉ).\n\nVisual: Hiển thị giá trị số của lực tác động thời gian thực.`
    },
    '11': {
        id: '11',
        title: 'Lực cản không khí bằng 2 tờ giấy',
        keywords: ['lực cản không khí', 'air resistance', 'free fall', 'rơi', 'giấy', 'drag'],
        file: 'sketch10.js',
        topic: 'Lực cản không khí (Air Resistance)',
        description: 'Mô phỏng ảnh hưởng của lực cản không khí đến chuyển động rơi tự do',
        fullPrompt: `Role: Bạn là một lập trình viên p5.js chuyên về mô phỏng động học chất lưu đơn giản.\n\nTask: Mô phỏng thả rơi đồng thời hai tờ giấy có cùng khối lượng: một tờ để phẳng và một tờ vo tròn.\n\nYêu cầu chi tiết:\n\nThực thể:\n- Tờ giấy 1: Một hình chữ nhật mỏng nằm ngang (diện tích tiếp xúc lớn).\n- Tờ giấy 2: Một hình tròn nhỏ (diện tích tiếp xúc nhỏ).\n\nVật lý rơi tự do:\n- Cả hai chịu cùng trọng lực g.\n- Lực cản không khí F_drag = k · v² · A (với A là diện tích bề mặt).\n\nTờ giấy phẳng sẽ rơi chậm và chao đảo (sử dụng sin() cho tọa độ x), trong khi tờ giấy vo tròn rơi nhanh gần như thẳng đứng.\n\nTương tác: Nhấn 'R' để đưa cả hai về vị trí trên cao và thả rơi lại cùng lúc.`
    }
};

// Helper function to remove Vietnamese accents and normalize strings
function normalizeText(str) {
    if (!str) return '';
    return str.toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Khử dấu
        .replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .replace(/[^a-z0-9\s]/g, ' ') // Giữ lại chữ và số
        .replace(/\s+/g, ' ')
        .trim();
}

// Helper function to find matching experiments
function findExperimentByKeywords(input) {
    if (!input || input.trim().length < 1) return null;

    const inputNorm = normalizeText(input);
    const inputWords = inputNorm.split(' ').filter(w => w.length > 0);

    let bestMatch = null;
    let maxScore = -1;

    // Duyệt qua tất cả thí nghiệm
    for (const exp of Object.values(EXPERIMENTS)) {
        let score = 0;
        const titleNorm = normalizeText(exp.title);
        const topicNorm = normalizeText(exp.topic);
        
        // 1. Khớp tiêu đề
        if (inputNorm.includes(titleNorm) || titleNorm.includes(inputNorm)) score += 50;

        // 2. Khớp từ khóa
        exp.keywords.forEach(k => {
            const knorm = normalizeText(k);
            if (inputNorm.includes(knorm)) score += 30;
            
            inputWords.forEach(word => {
                if (word.length > 1 && knorm.includes(word)) score += 5;
            });
        });

        // 3. Khớp từng từ trong tiêu đề
        inputWords.forEach(word => {
            if (word.length > 1 && titleNorm.includes(word)) score += 10;
        });

        if (score > maxScore && score > 0) {
            maxScore = score;
            bestMatch = exp;
        }
    }

    console.log(`🔍 Search result for "${input}":`, bestMatch ? bestMatch.title : 'None', 'Score:', maxScore);
    return bestMatch; // Trả về kết quả tốt nhất có thể (chỉ cần score > 0)
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EXPERIMENTS, findExperimentByKeywords };
}
