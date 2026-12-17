let box;
let pushing = false;
let pushForce = 0;
let staticFrictionThreshold = 50;
let kineticFriction = 0.3;

function setup() {
  createCanvas(windowWidth, windowHeight);
  box = new Box(width / 2, height / 2);
}

function draw() {
  background(220);

  // Draw surface
  fill(150);
  rect(0, height / 2 + 50, width, height / 2 - 50);

  box.update();
  box.display();

  // Draw force bar
  fill(255);
  rect(20, 20, 200, 20);
  fill(0, 255, 0);
  rect(20, 20, map(pushForce, 0, 100, 0, 200), 20);
  fill(255, 0, 0);
  rect(20 + map(staticFrictionThreshold, 0, 100, 0, 200), 15, 2, 30);

  // Labels
  fill(0);
  textSize(16);
  text("Push Force", 20, 60);
  text("Static Friction Threshold", 20, 80);

  text(`Current Force: ${pushForce.toFixed(1)}`, 250, 35);

  // Instructions
  text("Click and drag the box to push it", 20, height - 30);
}

function mousePressed() {
  if (dist(mouseX, mouseY, box.pos.x, box.pos.y) < box.size / 2) {
    pushing = true;
  }
}

function mouseReleased() {
  pushing = false;
  pushForce = 0;
  box.vel.x = 0;
}

function mouseDragged() {
  if (pushing) {
    let pushDir = mouseX - pmouseX;
    pushForce = abs(pushDir) * 2;
    if (pushForce > staticFrictionThreshold) {
      box.vel.x = pushDir * 0.1;
    } else {
      box.pos.x += pushDir * 0.01; // slight vibration
    }
  }
}

class Box {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = createVector(0, 0);
    this.size = 50;
  }

  update() {
    if (pushing && pushForce > staticFrictionThreshold) {
      this.vel.x *= (1 - kineticFriction);
    }
    this.pos.add(this.vel);
  }

  display() {
    fill(100, 50, 0);
    rect(this.pos.x - this.size / 2, this.pos.y - this.size / 2, this.size, this.size);
  }
}