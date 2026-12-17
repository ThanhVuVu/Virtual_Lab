let box;
let surfaceType = 'wood';
let frictionCoeff = 0.2;
let pulling = false;
let pullForce = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  box = new Box(width / 2, height / 2);
}

function draw() {
  background(220);

  // Draw surface
  if (surfaceType === 'ice') {
    fill(200, 220, 255);
  } else if (surfaceType === 'wood') {
    fill(139, 69, 19);
  } else if (surfaceType === 'sand') {
    fill(210, 180, 140);
  }
  rect(0, height / 2 + 50, width, height / 2 - 50);

  box.update();
  box.display();

  // Draw pull rope
  if (pulling) {
    stroke(0);
    line(box.pos.x, box.pos.y, mouseX, mouseY);
    // Draw force vectors
    drawVector(box.pos.x, box.pos.y, mouseX - box.pos.x, mouseY - box.pos.y, color(255, 0, 0)); // pull force
    let frictionForce = -frictionCoeff * 9.8 * 10; // simplified
    drawVector(box.pos.x, box.pos.y, frictionForce, 0, color(0, 255, 0)); // friction
  }

  // Display surface type
  fill(0);
  textSize(20);
  text(`Surface: ${surfaceType} (Friction: ${frictionCoeff})`, 20, 30);
  text("Press 1: Ice, 2: Wood, 3: Sand", 20, 50);
}

function mousePressed() {
  if (dist(mouseX, mouseY, box.pos.x, box.pos.y) < 50) {
    pulling = true;
  }
}

function mouseReleased() {
  pulling = false;
  pullForce = 0;
}

function keyPressed() {
  if (key === '1') {
    surfaceType = 'ice';
    frictionCoeff = 0.01;
  } else if (key === '2') {
    surfaceType = 'wood';
    frictionCoeff = 0.2;
  } else if (key === '3') {
    surfaceType = 'sand';
    frictionCoeff = 0.5;
  }
}

function drawVector(x, y, vx, vy, c) {
  push();
  stroke(c);
  strokeWeight(3);
  line(x, y, x + vx * 10, y + vy * 10);
  pop();
}

class Box {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.size = 50;
  }

  update() {
    if (pulling) {
      let pullDir = createVector(mouseX - this.pos.x, mouseY - this.pos.y);
      pullForce = pullDir.mag() / 10;
      pullDir.normalize();
      pullDir.mult(min(pullForce, frictionCoeff * 9.8 * 10)); // overcome friction
      this.vel.add(pullDir);
    }

    this.vel.mult(0.95);
    this.pos.add(this.vel);
  }

  display() {
    fill(100, 50, 0);
    rect(this.pos.x - this.size / 2, this.pos.y - this.size / 2, this.size, this.size);
  }
}