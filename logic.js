// Scripting Agent - generates p5.js code from prompts
class ScriptingAgent {
    constructor() {
        this.generatedCode = null;
    }

    // Main method to generate code from prompt
    async generateCode(prompt) {
        console.log('🤖 Scripting Agent - Generating code from prompt...');
        console.log('Prompt:', prompt);

        // Analyze prompt to determine experiment type
        const experimentType = this.analyzePrompt(prompt);
        
        // Generate appropriate p5.js code
        const code = this.generateP5Code(experimentType, prompt);
        
        this.generatedCode = code;
        return code;
    }

    // Analyze prompt to determine which type of simulation is needed
    analyzePrompt(prompt) {
        // Helper to remove accents for fuzzy matching
        const removeAccents = (str) => {
            return str.normalize('NFD')
                      .replace(/[\u0300-\u036f]/g, '')
                      .replace(/đ/g, 'd').replace(/Đ/g, 'D');
        };

        const promptLower = prompt.toLowerCase();
        const promptNormalized = removeAccents(promptLower);

        const types = {
            'oil_water': ['dau', 'nuoc', 'phan lop', 'oil', 'water', 'density'],
            'sugar_melting': ['duong', 'caramel', 'sugar', 'melting', 'dun nong'],
            'oxygen_combustion': ['oxygen', 'chay', 'nen', 'combustion', 'candle'],
            'filtration': ['loc', 'sulfur', 'filtration', 'separation'],
            'crystallization': ['muoi', 'bay hoi', 'evaporation', 'salt', 'ket tinh'],
            'sliding_friction': ['ma sat truot', 'sliding friction', 'keo hop', 'friction'],
            'static_friction': ['ma sat nghi', 'static friction', 'day box', 'threshold'],
            'air_resistance': ['luc can khong khi', 'air resistance', 'roi giay', 'drag']
        };

        for (const [type, keywords] of Object.entries(types)) {
            for (const keyword of keywords) {
                if (promptNormalized.includes(keyword) || promptLower.includes(keyword)) {
                    return type;
                }
            }
        }

        return 'default';
    }

    // Generate p5.js code based on experiment type
    generateP5Code(type, prompt) {
        const templates = {
            'oil_water': this.generateOilWaterCode,
            'sugar_melting': this.generateSugarMeltingCode,
            'oxygen_combustion': this.generateOxygenCombustionCode,
            'filtration': this.generateFiltrationCode,
            'crystallization': this.generateCrystallizationCode,
            'sliding_friction': this.generateSlidingFrictionCode,
            'static_friction': this.generateStaticFrictionCode,
            'air_resistance': this.generateAirResistanceCode,
            'default': this.generateDefaultCode
        };

        const generator = templates[type] || templates['default'];
        return generator.call(this, prompt);
    }

    generateOilWaterCode() {
        return `
let particles = [];
let containerX, containerY, containerW, containerH;
let isStirring = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  containerW = 400;
  containerH = 500;
  containerX = width / 2 - containerW / 2;
  containerY = height / 2 - containerH / 2;

  for (let i = 0; i < 200; i++) {
    particles.push(new Particle(random(containerX + 10, containerX + containerW - 10), random(containerY + containerH / 2, containerY + containerH - 10), 'water'));
  }

  for (let i = 0; i < 200; i++) {
    particles.push(new Particle(random(containerX + 10, containerX + containerW - 10), random(containerY + 10, containerY + containerH / 2), 'oil'));
  }
}

function draw() {
  background(220);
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
      this.buoyancy = -0.1;
    } else {
      this.color = color(255, 255, 0, 150);
      this.buoyancy = 0.1;
    }
  }

  update() {
    this.acc.y += this.buoyancy;

    if (isStirring) {
      let mouse = createVector(mouseX, mouseY);
      let dir = p5.Vector.sub(mouse, this.pos);
      dir.normalize();
      dir.mult(0.5);
      this.acc.add(dir);
    }

    if (this.pos.x < containerX + this.size / 2 || this.pos.x > containerX + containerW - this.size / 2) {
      this.vel.x *= -0.8;
      this.pos.x = constrain(this.pos.x, containerX + this.size / 2, containerX + containerW - this.size / 2);
    }
    if (this.pos.y < containerY + this.size / 2 || this.pos.y > containerY + containerH - this.size / 2) {
      this.vel.y *= -0.8;
      this.pos.y = constrain(this.pos.y, containerY + this.size / 2, containerY + containerH - this.size / 2);
    }

    this.vel.add(this.acc);
    this.vel.mult(0.95);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }

  display() {
    fill(this.color);
    noStroke();
    ellipse(this.pos.x, this.pos.y, this.size);
  }
}
`;
    }

    generateSugarMeltingCode() {
        return `
let sugarParticles = [];
let temperature = 20;

function setup() {
  createCanvas(windowWidth, windowHeight);

  for (let i = 0; i < 50; i++) {
    sugarParticles.push(new SugarParticle(random(width / 2 - 100, width / 2 + 100), random(height / 2 - 50, height / 2 + 50)));
  }
}

function draw() {
  background(200);

  let distToFlame = dist(mouseX, mouseY, width / 2, height - 100);
  temperature = map(distToFlame, 0, 200, 200, 20);
  temperature = constrain(temperature, 20, 300);

  fill(150);
  ellipse(width / 2, height / 2, 250, 150);

  let noiseVal = noise(frameCount * 0.1);
  let flameHeight = map(temperature, 20, 300, 20, 100);
  fill(255, 100, 0);
  noStroke();
  beginShape();
  vertex(width / 2, height - 100);
  vertex(width / 2 - 10 + noiseVal * 20, height - 100 - flameHeight / 2);
  vertex(width / 2 + noiseVal * 10, height - 100 - flameHeight);
  vertex(width / 2 + 10 - noiseVal * 20, height - 100 - flameHeight / 2);
  endShape(CLOSE);

  for (let p of sugarParticles) {
    p.update();
    p.display();
  }

  fill(0);
  textSize(20);
  text(\`Temperature: \${temperature.toFixed(0)}°C\`, 20, 30);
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
      this.vel.y += 0.5;
    }
    if (temperature > 200 && !this.burnt) {
      this.burnt = true;
      this.color = color(0);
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
`;
    }

    generateOxygenCombustionCode() {
        return `
let oxygenLevel = 21;
let flameSize = 50;
let flameBrightness = 255;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(100);

  fill(200, 200, 255, 100);
  stroke(0);
  rect(width / 2 - 100, height / 2 - 200, 200, 400);

  fill(255, 255, 0);
  rect(width / 2 - 10, height / 2 + 150, 20, 50);

  if (oxygenLevel > 0) {
    flameSize = map(oxygenLevel, 0, 50, 0, 100);
    flameBrightness = map(oxygenLevel, 0, 50, 50, 255);
    fill(255, flameBrightness / 2, 0, flameBrightness);
    noStroke();
    ellipse(width / 2, height / 2 + 140, flameSize, flameSize * 1.5);
  } else {
    fill(100, 100, 100, 150);
    ellipse(width / 2, height / 2 + 100, 30, 50);
  }

  fill(0);
  textSize(20);
  text(\`Oxygen: \${oxygenLevel}%\`, 20, 30);
  text("Use UP/DOWN arrows to adjust oxygen", 20, 60);
}

function keyPressed() {
  if (keyCode === UP_ARROW) {
    oxygenLevel = min(oxygenLevel + 1, 50);
  } else if (keyCode === DOWN_ARROW) {
    oxygenLevel = max(oxygenLevel - 1, 0);
  }
}
`;
    }

    generateFiltrationCode() {
        return `
let particles = [];
let funnelX, funnelY;
let pouring = false;
let cupEmpty = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  funnelX = width / 2;
  funnelY = height / 2 - 100;

  for (let i = 0; i < 100; i++) {
    particles.push(new Particle(random(width / 2 - 50, width / 2 + 50), height / 2 + 200, 'water'));
  }
  for (let i = 0; i < 50; i++) {
    particles.push(new Particle(random(width / 2 - 50, width / 2 + 50), height / 2 + 200, 'sulfur'));
  }
}

function draw() {
  background(220);

  fill(150);
  triangle(funnelX - 50, funnelY, funnelX + 50, funnelY, funnelX, funnelY + 100);

  fill(255);
  ellipse(funnelX, funnelY + 50, 80, 20);

  fill(200, 200, 255, 100);
  rect(funnelX - 40, funnelY + 120, 80, 100);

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
      this.vel.y -= 2;
    }

    if (this.pos.x > funnelX - 40 && this.pos.x < funnelX + 40 && this.pos.y > funnelY && this.pos.y < funnelY + 100) {
      if (this.type === 'water' && !this.passedFilter) {
        this.vel.y += 1;
        this.passedFilter = true;
      } else if (this.type === 'sulfur') {
        this.vel.y = 0;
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
`;
    }

    generateCrystallizationCode() {
        return `
let waterLevel = 100;
let saltCrystals = [];
let heating = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  for (let i = 0; i < 50; i++) {
    saltCrystals.push(new SaltCrystal(random(width / 2 - 80, width / 2 + 80), height / 2 + 50, false));
  }
}

function draw() {
  background(220);

  fill(200);
  ellipse(width / 2, height / 2, 200, 100);

  fill(0, 150, 255, 100);
  ellipse(width / 2, height / 2, 180, waterLevel);

  if (heating) {
    fill(255, 100, 0);
    ellipse(width / 2, height / 2 + 80, 30, 50);
  }

  if (heating && waterLevel > 0) {
    waterLevel -= 0.5;
  }

  if (waterLevel < 50) {
    for (let c of saltCrystals) {
      c.visible = true;
      c.display();
    }
  }

  if (heating) {
    for (let i = 0; i < 10; i++) {
      fill(255, 255, 255, random(50, 100));
      ellipse(random(width / 2 - 50, width / 2 + 50), height / 2 - 50 - random(0, 50), random(5, 15));
    }
  }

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
`;
    }

    generateSlidingFrictionCode() {
        return `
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

  if (pulling) {
    stroke(0);
    line(box.pos.x, box.pos.y, mouseX, mouseY);
    drawVector(box.pos.x, box.pos.y, mouseX - box.pos.x, mouseY - box.pos.y, color(255, 0, 0));
    let frictionForce = -frictionCoeff * 9.8 * 10;
    drawVector(box.pos.x, box.pos.y, frictionForce, 0, color(0, 255, 0));
  }

  fill(0);
  textSize(20);
  text(\`Surface: \${surfaceType} (Friction: \${frictionCoeff})\`, 20, 30);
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
      pullDir.mult(min(pullForce, frictionCoeff * 9.8 * 10));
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
`;
    }

    generateStaticFrictionCode() {
        return `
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

  fill(150);
  rect(0, height / 2 + 50, width, height / 2 - 50);

  box.update();
  box.display();

  fill(255);
  rect(20, 20, 200, 20);
  fill(0, 255, 0);
  rect(20, 20, map(pushForce, 0, 100, 0, 200), 20);
  fill(255, 0, 0);
  rect(20 + map(staticFrictionThreshold, 0, 100, 0, 200), 15, 2, 30);

  fill(0);
  textSize(16);
  text("Push Force", 20, 60);
  text("Static Friction Threshold", 20, 80);
  text(\`Current Force: \${pushForce.toFixed(1)}\`, 250, 35);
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
      box.pos.x += pushDir * 0.01;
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
`;
    }

    generateAirResistanceCode() {
        return `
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

  fill(0);
  textSize(16);
  text("Press R to drop papers", 20, 30);
}

function resetPapers() {
  paper1 = new Paper(width / 2 - 100, 100, 'flat');
  paper2 = new Paper(width / 2 + 100, 100, 'crumpled');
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
    this.area = type === 'flat' ? 100 : 25;
    this.dragCoeff = 0.5;
  }

  update() {
    this.acc.y = 0.5;

    let speed = this.vel.mag();
    let dragMagnitude = this.dragCoeff * speed * speed * this.area * 0.001;
    let drag = this.vel.copy();
    drag.normalize();
    drag.mult(-dragMagnitude);
    this.acc.add(drag);

    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);

    if (this.type === 'flat') {
      this.pos.x += sin(frameCount * 0.1) * 2;
    }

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
`;
    }

    generateDefaultCode() {
        return `
// Default template for custom p5.js sketch
function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  
  fill(0);
  textSize(32);
  textAlign(CENTER, CENTER);
  text("Nhấn R để bắt đầu", width / 2, height / 2);
  
  fill(100);
  textSize(16);
  text("Chỉnh sửa code tại đây", width / 2, height / 2 + 50);
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    console.log('Starting simulation...');
  }
}
`;
    }
}

// Export the class
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ScriptingAgent };
}