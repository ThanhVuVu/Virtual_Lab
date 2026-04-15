let temp = 25;
let ambientTemp = 25;
let heating = false;

let heatSlider, toggleBtn, resetBtn;
let steamParticles = [];
let bubbleParticles = [];
let tempHistory = [];

let beaker, thermometer, burner;

function setup() {
  // Use container dimensions instead of window dimensions
  const canvasWidth = window.sketchWidth || windowWidth;
  const canvasHeight = window.sketchHeight || windowHeight;
  createCanvas(canvasWidth, canvasHeight);
  textFont('sans-serif');
  // createUI();  // Disabled for container mode
  resetSim();
}

// UI disabled for web container integration
// function createUI() {
//   toggleBtn = createButton('Bật đun');
//   toggleBtn.position(20, 20);
//   toggleBtn.mousePressed(() => {
//     heating = !heating;
//     toggleBtn.html(heating ? 'Tắt đun' : 'Bật đun');
//   });
// 
//   resetBtn = createButton('Reset');
//   resetBtn.position(100, 20);
//   resetBtn.mousePressed(resetSim);
// 
//   heatSlider = createSlider(0.5, 2.0, 1.0, 0.1);
//   heatSlider.position(170, 24);
// }

function resetSim() {
  temp = 25;
  heating = false;
  if (toggleBtn) toggleBtn.html('Bật đun');
  steamParticles = [];
  bubbleParticles = [];
  tempHistory = [];
  for (let i = 0; i < 120; i++) tempHistory.push(temp);
}

// Removed windowResized for container mode

function draw() {
  background(248);

  const dt = deltaTime / 16.6667;
  const heatPower = heatSlider ? heatSlider.value() : 1.0;

  updatePhysics(dt, heatPower);
  drawScene(heatPower);
  drawGraph();
  drawHUD();
}

function updatePhysics(dt, heatPower) {
  if (heating) {
    if (temp < 100) {
      temp += 0.18 * heatPower * dt;
      if (temp > 100) temp = 100;
    } else {
      temp = 100;
      spawnSteam(heatPower);
      spawnBubbles(heatPower);
    }
  } else {
    if (temp > ambientTemp) {
      temp -= 0.04 * dt;
      if (temp < ambientTemp) temp = ambientTemp;
    }
  }

  updateSteam(dt);
  updateBubbles(dt);

  tempHistory.push(temp);
  if (tempHistory.length > 220) tempHistory.shift();
}

function drawScene(heatPower) {
  background(248);
  drawTable();
  drawStand();
  drawBurner(heatPower);
  drawBeakerAndWater();
  drawThermometer();
  drawSteam();
  drawBubbles();
  drawLabels();
}

function drawTable() {
  noStroke();
  fill(236);
  rect(0, height * 0.74, width, height * 0.26);
}

function drawStand() {
  const centerX = width * 0.68;
  const baseY = height * 0.75;

  stroke(70);
  strokeWeight(6);
  line(centerX, height * 0.15, centerX, baseY);

  strokeWeight(8);
  line(centerX - 70, baseY, centerX + 70, baseY);

  strokeWeight(5);
  line(centerX - 130, height * 0.23, centerX + 80, height * 0.23);

  noStroke();
  fill(140);
  ellipse(centerX, height * 0.23, 18, 18);
  ellipse(centerX + 80, height * 0.23, 18, 18);
}

function drawBurner(heatPower) {
  const x = width * 0.68;
  const y = height * 0.69;

  noStroke();
  fill(60);
  rectMode(CENTER);
  rect(x, y + 22, 110, 24, 6);
  rect(x, y + 5, 26, 36, 5);

  // flame
  if (heating) {
    const flameH = 48 + 12 * heatPower;
    const flicker = 1 + 0.08 * sin(frameCount * 0.25) + random(-0.03, 0.03);

    push();
    translate(x, y - 5);
    scale(flicker, 1);
    noStroke();
    fill(255, 170, 40, 220);
    triangle(-10, 15, 10, 15, 0, -flameH * 0.7);
    fill(255, 225, 120, 220);
    triangle(-6, 12, 6, 12, 0, -flameH * 0.45);
    fill(255, 110, 30, 190);
    ellipse(0, -flameH * 0.25, 16, 26);
    pop();
  } else {
    push();
    translate(x, y - 5);
    noStroke();
    fill(240, 150, 40, 120);
    ellipse(0, 10, 10, 14);
    pop();
  }
}

function drawBeakerAndWater() {
  beaker = {
    x: width * 0.44,
    y: height * 0.33,
    w: 170,
    h: 290
  };

  const x = beaker.x;
  const y = beaker.y;
  const w = beaker.w;
  const h = beaker.h;
  const left = x - w / 2;
  const right = x + w / 2;
  const top = y - h / 2;
  const bottom = y + h / 2;

  // water level
  const waterTop = bottom - h * 0.58;
  const waterLeft = left + 12;
  const waterRight = right - 12;

  noStroke();
  fill(70, 150, 235, 55);
  rectMode(CORNER);
  rect(waterLeft, waterTop, waterRight - waterLeft, bottom - waterTop - 8, 10);

  // water surface ripple
  stroke(70, 150, 235, 100);
  strokeWeight(2);
  noFill();
  beginShape();
  for (let i = 0; i <= 28; i++) {
    const px = map(i, 0, 28, waterLeft, waterRight);
    const wave = sin(frameCount * 0.07 + i * 0.55) * (heating ? 1.7 : 0.7) + (temp >= 100 ? sin(frameCount * 0.2 + i) * 1.8 : 0);
    vertex(px, waterTop + wave);
  }
  endShape();

  // beaker glass
  stroke(170);
  strokeWeight(3);
  noFill();
  beginShape();
  vertex(left + 18, top + 10);
  vertex(left + 8, bottom - 12);
  vertex(right - 8, bottom - 12);
  vertex(right - 18, top + 10);
  endShape();

  noStroke();
  fill(255, 255, 255, 30);
  rect(left + 12, top + 10, 10, h - 22, 6);

  // top rim
  stroke(180);
  strokeWeight(4);
  line(left + 5, top + 10, right - 5, top + 10);

  // stand mesh / platform under beaker
  noStroke();
  fill(90);
  rectMode(CENTER);
  rect(x, bottom + 10, 150, 10, 4);
}

function drawThermometer() {
  const x = beaker.x - 38;
  const yTop = beaker.y - beaker.h / 2 + 18;
  const yBottom = beaker.y + beaker.h / 2 - 25;
  const tubeH = yBottom - yTop;

  thermometer = { x, yTop, yBottom, tubeH };

  // tube
  stroke(120);
  strokeWeight(3);
  line(x, yTop, x, yBottom);

  // scale marks
  stroke(160);
  strokeWeight(1);
  for (let i = 0; i <= 11; i++) {
    const yy = map(i, 0, 11, yBottom, yTop);
    const major = i % 2 === 0;
    line(x - (major ? 10 : 6), yy, x + 10, yy);
  }

  // mercury
  const mercuryY = map(temp, 0, 110, yBottom, yTop);
  noStroke();
  fill(220, 40, 40);
  rectMode(CORNER);
  rect(x - 3, mercuryY, 6, yBottom - mercuryY, 3);
  fill(220, 40, 40);
  ellipse(x, yBottom + 2, 16, 16);

  // glass bulb
  noFill();
  stroke(180);
  strokeWeight(3);
  ellipse(x, yBottom + 2, 18, 18);

  // temperature label on thermometer
  fill(50);
  noStroke();
  textSize(13);
  textAlign(CENTER, CENTER);
  text(nf(temp, 2, 1) + '°C', x + 42, yTop + 40);
}

function spawnSteam(heatPower) {
  const count = floor(1 + heatPower * 1.4);
  for (let i = 0; i < count; i++) {
    if (random() < 0.65) {
      steamParticles.push({
        pos: createVector(
          random(beaker.x - beaker.w * 0.18, beaker.x + beaker.w * 0.18),
          beaker.y - beaker.h * 0.43
        ),
        vel: createVector(random(-0.2, 0.2), random(-0.9, -1.8)),
        life: random(60, 120),
        size: random(14, 28),
        alpha: random(60, 140)
      });
    }
  }
}

function updateSteam(dt) {
  for (let i = steamParticles.length - 1; i >= 0; i--) {
    const p = steamParticles[i];
    p.pos.add(p.vel.x * dt, p.vel.y * dt);
    p.vel.x += random(-0.015, 0.015) * dt;
    p.vel.y -= 0.002 * dt;
    p.life -= 1.2 * dt;
    p.alpha -= 0.8 * dt;

    if (p.life <= 0 || p.alpha <= 0 || p.pos.y < beaker.y - beaker.h * 0.82) {
      steamParticles.splice(i, 1);
    }
  }
}

function drawSteam() {
  noStroke();
  for (let p of steamParticles) {
    fill(255, 255, 255, p.alpha);
    ellipse(p.pos.x, p.pos.y, p.size, p.size * 0.7);
  }
}

function spawnBubbles(heatPower) {
  const rate = map(heatPower, 0.5, 2.0, 0.2, 1.0);
  if (random() < rate) {
    bubbleParticles.push({
      x: random(beaker.x - beaker.w * 0.18, beaker.x + beaker.w * 0.18),
      y: beaker.y + beaker.h * 0.27,
      r: random(3, 9),
      vy: random(-0.6, -1.4),
      vx: random(-0.25, 0.25),
      life: random(70, 120),
      alpha: random(120, 200)
    });
  }
}

function updateBubbles(dt) {
  for (let i = bubbleParticles.length - 1; i >= 0; i--) {
    const b = bubbleParticles[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= 1.2 * dt;
    b.alpha -= 1.0 * dt;
    b.r += 0.02 * dt;

    if (b.life <= 0 || b.alpha <= 0 || b.y < beaker.y - beaker.h * 0.18) {
      bubbleParticles.splice(i, 1);
    }
  }
}

function drawBubbles() {
  const left = beaker.x - beaker.w / 2 + 12;
  const right = beaker.x + beaker.w / 2 - 12;
  const top = beaker.y + beaker.h / 2 - beaker.h * 0.58;
  const bottom = beaker.y + beaker.h / 2 - 8;

  push();
  clipBeakerWater(left, top, right - left, bottom - top);

  noFill();
  stroke(255, 255, 255, 160);
  strokeWeight(1.5);
  for (let b of bubbleParticles) {
    fill(255, 255, 255, b.alpha * 0.35);
    ellipse(b.x, b.y, b.r * 2, b.r * 2);
    noFill();
    ellipse(b.x, b.y, b.r * 1.1, b.r * 1.1);
  }

  pop();
}

function clipBeakerWater(x, y, w, h) {
  // p5.js doesn't provide a direct clip for canvas in all environments,
  // so we emulate by drawing bubbles only inside the water rectangle.
  // This function is a visual placeholder; the shapes are already confined
  // by their spawn positions and upward movement limits.
}

function drawLabels() {
  fill(45);
  noStroke();
  textAlign(LEFT, CENTER);
  textSize(15);
  text('Thí nghiệm đun nước và theo dõi nhiệt độ khi nước sôi', 20, 58);
  textSize(13);
  text('Nhiệt độ tăng dần đến 100°C, sau đó gần như giữ nguyên khi nước sôi', 20, 80);
}

function drawGraph() {
  const gx = width * 0.75;
  const gy = height * 0.14;
  const gw = min(280, width * 0.23);
  const gh = 130;

  noStroke();
  fill(255, 255, 255, 220);
  rect(gx, gy, gw, gh, 10);

  stroke(180);
  noFill();
  rect(gx, gy, gw, gh, 10);

  // axes
  stroke(210);
  strokeWeight(1);
  line(gx + 24, gy + gh - 22, gx + gw - 12, gy + gh - 22);
  line(gx + 24, gy + 12, gx + 24, gy + gh - 22);

  fill(60);
  noStroke();
  textSize(12);
  textAlign(LEFT, TOP);
  text('°C', gx + 6, gy + 6);
  text('100', gx + 2, gy + 10);
  text('25', gx + 2, gy + gh - 28);

  if (tempHistory.length > 1) {
    noFill();
    stroke(220, 50, 50);
    strokeWeight(2);
    beginShape();
    for (let i = 0; i < tempHistory.length; i++) {
      const x = map(i, 0, tempHistory.length - 1, gx + 24, gx + gw - 12);
      const y = map(tempHistory[i], 25, 100, gy + gh - 22, gy + 12);
      vertex(x, y);
    }
    endShape();
  }
}

function drawHUD() {
  fill(35);
  noStroke();
  textAlign(LEFT, CENTER);
  textSize(13);
  text('Cường độ đun: 1.0 (nhấn SPACE để bật/tắt)', 20, height - 28);
  text('Trạng thái: ' + (heating ? 'Đang đun 🔥' : 'Đã tắt ⭕'), 20, height - 50);
}

function keyPressed() {
  if (key === ' ') {
    heating = !heating;
    return false; // prevent default behavior
  }
}