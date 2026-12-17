let waterLevel = 100;
let saltCrystals = [];
let heating = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Create initial salt ions (invisible)
  for (let i = 0; i < 50; i++) {
    saltCrystals.push(new SaltCrystal(random(width / 2 - 80, width / 2 + 80), height / 2 + 50, false));
  }
}

function draw() {
  background(220);

  // Draw Petri dish
  fill(200);
  ellipse(width / 2, height / 2, 200, 100);

  // Draw water
  fill(0, 150, 255, 100);
  ellipse(width / 2, height / 2, 180, waterLevel);

  // Draw flame
  if (heating) {
    fill(255, 100, 0);
    ellipse(width / 2, height / 2 + 80, 30, 50);
  }

  // Update water level
  if (heating && waterLevel > 0) {
    waterLevel -= 0.5;
  }

  // Show salt crystals when water evaporates
  if (waterLevel < 50) {
    for (let c of saltCrystals) {
      c.visible = true;
      c.display();
    }
  }

  // Steam effect
  if (heating) {
    for (let i = 0; i < 10; i++) {
      fill(255, 255, 255, random(50, 100));
      ellipse(random(width / 2 - 50, width / 2 + 50), height / 2 - 50 - random(0, 50), random(5, 15));
    }
  }

  // Instructions
  fill(0);
  textSize(16);
  text("Hold SPACE to heat and evaporate water", 20, 30);
}

function keyPressed() {
  if (key === ' ') {
    heating = true;
  }
}

function keyReleased() {
  if (key === ' ') {
    heating = false;
  }
}

class SaltCrystal {
  constructor(x, y, visible) {
    this.pos = createVector(x, y);
    this.visible = visible;
  }

  display() {
    if (this.visible) {
      fill(255);
      noStroke();
      rect(this.pos.x, this.pos.y, 5, 5);
    }
  }
}