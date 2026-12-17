let particles = [];
let containerX, containerY, containerW, containerH;
let isStirring = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  containerW = 400;
  containerH = 500;
  containerX = width / 2 - containerW / 2;
  containerY = height / 2 - containerH / 2;

  // Create water particles (blue)
  for (let i = 0; i < 200; i++) {
    particles.push(new Particle(random(containerX + 10, containerX + containerW - 10), random(containerY + containerH / 2, containerY + containerH - 10), 'water'));
  }

  // Create oil particles (yellow-green)
  for (let i = 0; i < 200; i++) {
    particles.push(new Particle(random(containerX + 10, containerX + containerW - 10), random(containerY + 10, containerY + containerH / 2), 'oil'));
  }
}

function draw() {
  background(220);

  // Draw container
  fill(255);
  stroke(0);
  rect(containerX, containerY, containerW, containerH);

  isStirring = mouseIsPressed;

  for (let p of particles) {
    p.update();
    p.display();
  }
}

class Particle {
  constructor(x, y, type) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
    this.type = type;
    this.size = 5;
    if (this.type === 'water') {
      this.color = color(0, 100, 255, 150);
      this.buoyancy = -0.1; // sinks
    } else {
      this.color = color(255, 255, 0, 150);
      this.buoyancy = 0.1; // floats
    }
  }

  update() {
    // Buoyancy force
    this.acc.y += this.buoyancy;

    // Stirring force when mouse pressed
    if (isStirring) {
      let mouse = createVector(mouseX, mouseY);
      let dir = p5.Vector.sub(mouse, this.pos);
      dir.normalize();
      dir.mult(0.5);
      this.acc.add(dir);
    }

    // Collision with container walls
    if (this.pos.x < containerX + this.size / 2 || this.pos.x > containerX + containerW - this.size / 2) {
      this.vel.x *= -0.8;
      this.pos.x = constrain(this.pos.x, containerX + this.size / 2, containerX + containerW - this.size / 2);
    }
    if (this.pos.y < containerY + this.size / 2 || this.pos.y > containerY + containerH - this.size / 2) {
      this.vel.y *= -0.8;
      this.pos.y = constrain(this.pos.y, containerY + this.size / 2, containerY + containerH - this.size / 2);
    }

    // Update physics
    this.vel.add(this.acc);
    this.vel.mult(0.95); // damping
    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  display() {
    fill(this.color);
    noStroke();
    ellipse(this.pos.x, this.pos.y, this.size);
  }
}