let origin;
let angle;
let angleVel = 0;
let angleAcc = 0;
let len = 300;
let g = 0.5; // Trọng trường
let damping = 0.985; // Hệ số ma sát

function setup() {
  // Use container dimensions instead of window dimensions
  const canvasWidth = window.sketchWidth || windowWidth;
  const canvasHeight = window.sketchHeight || windowHeight;
  createCanvas(canvasWidth, canvasHeight);
  origin = createVector(width / 2, 100);
  angle = 0; // Vị trí cân bằng ban đầu
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(15);

  // --- PHẦN 1: TÍNH TOÁN VẬT LÝ ---
  
  // 1. Gia tốc do trọng lực (Restoring Force)
  // a = -(g/L) * sin(theta)
  angleAcc = (-1 * g / len) * sin(angle);

  // 2. Gia tốc do lực từ (Magnetic Interaction)
  let bobPos = createVector(
    len * sin(angle) + origin.x,
    len * cos(angle) + origin.y
  );
  let magnetPos = createVector(mouseX, mouseY);
  let dist = p5.Vector.dist(bobPos, magnetPos);

  if (dist < 250 && dist > 10) { // Giới hạn khoảng cách ảnh hưởng
    // Hướng lực đẩy (từ nam châm -> bóng)
    let forceVec = p5.Vector.sub(magnetPos, bobPos);
    
    // Độ lớn lực đẩy (Tỉ lệ nghịch với khoảng cách)
    let strength = map(dist, 0, 250, 3, 0); 
    forceVec.setMag(strength);

    // Chiếu lực lên phương tiếp tuyến của quỹ đạo (Tangent)
    // Vector tiếp tuyến tại góc theta là (cos(theta), -sin(theta))
    let tangent = createVector(cos(angle), -sin(angle));
    let forceTangential = forceVec.dot(tangent);

    // Torque = r * F -> Gia tốc góc alpha = Torque / I = F_tangential / (m * L)
    // Ở đây ta đơn giản hóa m = 1
    angleAcc += forceTangential / len;

  }

  // 3. Tích phân Euler (Euler Integration)
  angleVel += angleAcc;
  angleVel *= damping; // Air resistance
  angle += angleVel;

  // --- PHẦN 2: HIỂN THỊ (RENDERING) ---

  // Vẽ dây treo
  stroke(200);
  strokeWeight(2);
  line(origin.x, origin.y, bobPos.x, bobPos.y);

  // Vẽ quả bóng (Bob)
  noStroke();
  fill(150, 160, 175); // Metallic silver
  ellipse(bobPos.x, bobPos.y, 40, 40);
  fill(255, 80); // Specular highlight
  ellipse(bobPos.x - 6, bobPos.y - 6, 12, 12);

  // Vẽ Nam châm (Magnet)
  drawMagnet(mouseX, mouseY);
}

function drawMagnet(x, y) {
  push();
  translate(x, y);
  let w = 80, h = 30;
  
  // North (Red)
  fill(200, 30, 30);
  rect(-w/4, 0, w/2, h, 5, 0, 0, 5);
  fill(255);
  text("N", -w/4, 0);
  
  // South (Blue)
  fill(30, 70, 200);
  rect(w/4, 0, w/2, h, 0, 5, 5, 0);
  fill(255);
  text("S", w/4, 0);
  pop();
}

function keyPressed() {
  // Reset
  angle = 0;
  angleVel = 0;
}

function windowResized() {
  // Don't resize canvas in container mode
  // resizeCanvas(windowWidth, windowHeight);
  // origin.set(width / 2, 100);
}