let sugarParticles = [];
let temperature = 20;
let flameX, flameY;

function setup() {
  createCanvas(windowWidth, windowHeight);
  flameX = width / 2;
  flameY = height - 100;

  // Create sugar particles
  for (let i = 0; i < 50; i++) {
    sugarParticles.push(new SugarParticle(random(width / 2 - 100, width / 2 + 100), random(height / 2 - 50, height / 2 + 50)));
  }
}

function draw() {
  background(200);

  // Update temperature based on mouse distance to flame
  let distToFlame = dist(mouseX, mouseY, flameX, flameY);
  temperature = map(distToFlame, 0, 200, 200, 20);
  temperature = constrain(temperature, 20, 300);

  // Draw bowl
  fill(150);
  ellipse(width / 2, height / 2, 250, 150);

  // Draw flame
  drawFlame();

  // Update and display sugar particles
  for (let p of sugarParticles) {
    p.update();
    p.display();
  }

  // Display temperature
  fill(0);
  textSize(20);
  text(`Temperature: ${temperature.toFixed(0)}°C`, 20, 30);
}

function drawFlame() {
  let noiseVal = noise(frameCount * 0.1);
  let flameHeight = map(temperature, 20, 300, 20, 100);
  fill(255, 100, 0);
  noStroke();
  beginShape();
  vertex(flameX, flameY);
  vertex(flameX - 10 + noiseVal * 20, flameY - flameHeight / 2);
  vertex(flameX + noiseVal * 10, flameY - flameHeight);
  vertex(flameX + 10 - noiseVal * 20, flameY - flameHeight / 2);
  endShape(CLOSE);
}

class SugarParticle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.color = color(255);
    this.melted = false;
    this.burnt = false;
  }

  update() {
    if (temperature > 100 && !this.melted) {
      this.melted = true;
      this.color = lerpColor(color(255), color(139, 69, 19), (temperature - 100) / 100);
      this.vel.y += 0.5; // flow down
    }
    if (temperature > 200 && !this.burnt) {
      this.burnt = true;
      this.color = color(0);
      // Add smoke
      // For simplicity, just change color
    }

    this.vel.mult(0.98);
    this.pos.add(this.vel);
  }

  display() {
    fill(this.color);
    noStroke();
    ellipse(this.pos.x, this.pos.y, 10);
  }
}