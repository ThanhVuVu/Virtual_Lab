let paper1, paper2;
let dropped = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  resetPapers();
}

function draw() {
  background(220);

  if (dropped) {
    paper1.update();
    paper2.update();
  }

  paper1.display();
  paper2.display();

  // Instructions
  fill(0);
  textSize(16);
  text("Press R to drop papers", 20, 30);
}

function resetPapers() {
  paper1 = new Paper(width / 2 - 100, 100, 'flat'); // large area
  paper2 = new Paper(width / 2 + 100, 100, 'crumpled'); // small area
  dropped = false;
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    resetPapers();
    dropped = true;
  }
}

class Paper {
  constructor(x, y, type) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
    this.type = type;
    this.area = type === 'flat' ? 100 : 25; // cross-sectional area
    this.dragCoeff = 0.5;
  }

  update() {
    // Gravity
    this.acc.y = 0.5;

    // Air resistance
    let speed = this.vel.mag();
    let dragMagnitude = this.dragCoeff * speed * speed * this.area * 0.001;
    let drag = this.vel.copy();
    drag.normalize();
    drag.mult(-dragMagnitude);
    this.acc.add(drag);

    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);

    // Flat paper oscillates
    if (this.type === 'flat') {
      this.pos.x += sin(frameCount * 0.1) * 2;
    }

    // Stop at bottom
    if (this.pos.y > height - 50) {
      this.pos.y = height - 50;
      this.vel.y = 0;
    }
  }

  display() {
    fill(255);
    stroke(0);
    if (this.type === 'flat') {
      rect(this.pos.x - 25, this.pos.y - 35, 50, 70);
    } else {
      ellipse(this.pos.x, this.pos.y, 30, 30);
    }
  }
}