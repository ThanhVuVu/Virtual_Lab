let papers = [];
let numPapers = 25;
let charged = false;
let damping = 0.97;

let clothZone;
let rubbingTime = 0;
let rubbingThreshold = 10; // frames needed to charge

function setup() {
  // Use container dimensions instead of window dimensions
  const canvasWidth = window.sketchWidth || windowWidth;
  const canvasHeight = window.sketchHeight || windowHeight;
  createCanvas(canvasWidth, canvasHeight);
  resetPapers();

  clothZone = {
    x: width * 0.1,
    y: height * 0.7,
    w: 120,
    h: 80
  };
}

function resetPapers() {
  papers = [];
  for (let i = 0; i < numPapers; i++) {
    papers.push({
      pos: createVector(random(width), random(height * 0.6 + height * 0.3)),
      vel: createVector(0, 0),
      acc: createVector(0, 0),
      size: random(6, 10)
    });
  }
}

function draw() {
  background(245);

  // Draw cloth
  fill(180, 200, 255);
  noStroke();
  rect(clothZone.x, clothZone.y, clothZone.w, clothZone.h, 10);
  fill(50);
  textSize(12);
  text("Cloth", clothZone.x + 30, clothZone.y + clothZone.h / 2);

  // Check rubbing (rod inside cloth zone)
  let insideCloth =
    mouseX > clothZone.x &&
    mouseX < clothZone.x + clothZone.w &&
    mouseY > clothZone.y &&
    mouseY < clothZone.y + clothZone.h;

  if (insideCloth) {
    rubbingTime++;
    if (rubbingTime > rubbingThreshold) {
      charged = true;
    }
  } else {
    rubbingTime = 0;
  }

  // Draw rod
  push();
  translate(mouseX, mouseY);
  rotate(PI / 6);
  strokeWeight(6);
  stroke(charged ? color(255, 100, 100) : 100);
  line(-60, 0, 60, 0);
  pop();

  // Update papers
  for (let p of papers) {
    p.acc.set(0, 0);

    if (charged) {
      let rodPos = createVector(mouseX, mouseY);
      let dir = p5.Vector.sub(rodPos, p.pos);
      let d = dir.mag();

      if (d < 180) {
        dir.normalize();
        let strength = constrain(200 / (d * d + 50), 0, 0.5);
        dir.mult(strength);

        dir.add(createVector(random(-0.02, 0.02), random(-0.02, 0.02)));

        p.acc.add(dir);
        p.highlight = true;
      } else {
        p.highlight = false;
      }
    } else {
      p.highlight = false;
    }

    // Physics
    p.vel.add(p.acc);
    p.vel.mult(damping);
    p.pos.add(p.vel);

    // Floor constraint
    if (p.pos.y > height - 10) {
      p.pos.y = height - 10;
      p.vel.y *= -0.3;
    }

    // Draw paper
    noStroke();
    fill(p.highlight ? color(255, 150, 150) : 200);
    rectMode(CENTER);
    rect(p.pos.x, p.pos.y, p.size, p.size);
  }

  // UI text
  fill(50);
  textSize(14);
  text("Rub the rod on the cloth to charge | R: Reset", 20, 30);
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    resetPapers();
    charged = false;
  }
}