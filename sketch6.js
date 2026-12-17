let particles = [];
let funnelX, funnelY;
let pouring = false;
let cupEmpty = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  funnelX = width / 2;
  funnelY = height / 2 - 100;

  // Create mixture particles
  for (let i = 0; i < 100; i++) {
    particles.push(new Particle(random(width / 2 - 50, width / 2 + 50), height / 2 + 200, 'water'));
  }
  for (let i = 0; i < 50; i++) {
    particles.push(new Particle(random(width / 2 - 50, width / 2 + 50), height / 2 + 200, 'sulfur'));
  }
}

function draw() {
  background(220);

  // Draw funnel
  fill(150);
  triangle(funnelX - 50, funnelY, funnelX + 50, funnelY, funnelX, funnelY + 100);

  // Draw filter paper
  fill(255);
  ellipse(funnelX, funnelY + 50, 80, 20);

  // Draw beaker below
  fill(200, 200, 255, 100);
  rect(funnelX - 40, funnelY + 120, 80, 100);

  // Draw cup
  fill(150);
  rect(width / 2 - 60, height / 2 + 150, 120, 80);

  if (mouseIsPressed && !cupEmpty) {
    pouring = true;
  } else {
    pouring = false;
  }

  for (let p of particles) {
    p.update();
    p.display();
  }

  // Check if cup is empty
  let particlesInCup = particles.filter(p => p.pos.y > height / 2 + 150 && p.pos.x > width / 2 - 60 && p.pos.x < width / 2 + 60);
  if (particlesInCup.length === 0 && pouring) {
    cupEmpty = true;
    fill(0);
    textSize(24);
    text("Tách chất thành công!", width / 2 - 100, height / 2 - 200);
  }
}

class Particle {
  constructor(x, y, type) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.type = type;
    this.size = 5;
    this.passedFilter = false;
    if (this.type === 'water') {
      this.color = color(0, 150, 255);
    } else {
      this.color = color(255, 255, 0);
    }
  }

  update() {
    if (pouring && this.pos.y > height / 2 + 150) {
      this.vel.y -= 2; // pour down
    }

    // Filter logic
    if (this.pos.x > funnelX - 40 && this.pos.x < funnelX + 40 && this.pos.y > funnelY && this.pos.y < funnelY + 100) {
      if (this.type === 'water' && !this.passedFilter) {
        this.vel.y += 1; // pass through
        this.passedFilter = true;
      } else if (this.type === 'sulfur') {
        this.vel.y = 0; // stay on filter
        this.pos.y = funnelY + 50;
      }
    }

    this.vel.mult(0.98);
    this.pos.add(this.vel);
  }

  display() {
    fill(this.color);
    noStroke();
    ellipse(this.pos.x, this.pos.y, this.size);
  }
}