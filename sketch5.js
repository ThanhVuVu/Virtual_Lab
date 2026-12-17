let oxygenLevel = 21; // %
let flameSize = 50;
let flameBrightness = 255;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(100);

  // Draw jar
  fill(200, 200, 255, 100);
  stroke(0);
  rect(width / 2 - 100, height / 2 - 200, 200, 400);

  // Draw candle
  fill(255, 255, 0);
  rect(width / 2 - 10, height / 2 + 150, 20, 50);

  // Draw flame
  if (oxygenLevel > 0) {
    flameSize = map(oxygenLevel, 0, 50, 0, 100);
    flameBrightness = map(oxygenLevel, 0, 50, 50, 255);
    fill(255, flameBrightness / 2, 0, flameBrightness);
    noStroke();
    ellipse(width / 2, height / 2 + 140, flameSize, flameSize * 1.5);
  } else {
    // Smoke
    fill(100, 100, 100, 150);
    ellipse(width / 2, height / 2 + 100, 30, 50);
  }

  // Display oxygen level
  fill(0);
  textSize(20);
  text(`Oxygen: ${oxygenLevel}%`, 20, 30);

  // Instructions
  text("Use UP/DOWN arrows to adjust oxygen", 20, 60);
}

function keyPressed() {
  if (keyCode === UP_ARROW) {
    oxygenLevel = min(oxygenLevel + 1, 50);
  } else if (keyCode === DOWN_ARROW) {
    oxygenLevel = max(oxygenLevel - 1, 0);
  }
}