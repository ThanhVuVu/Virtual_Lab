// Helper for creating p5 sketches in containers
class SketchWrapper {
    static async loadSketch(sketchFile, containerId, containerWidth, containerHeight) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error(`Container ${containerId} not found`);
            return;
        }

        // Clear container first
        container.innerHTML = '';

        // Get actual container size if not provided
        const actualWidth = containerWidth || container.offsetWidth || 600;
        const actualHeight = containerHeight || container.offsetHeight || 500;

        console.log(`Loading sketch: ${sketchFile} with size ${actualWidth}x${actualHeight}`);

        // Store container info globally for sketch access
        window.sketchContainer = container;
        window.sketchWidth = actualWidth;
        window.sketchHeight = actualHeight;

        // Create a new p5 instance with specific container
        return new Promise((resolve, reject) => {
            try {
                // Load the sketch file
                const script = document.createElement('script');
                script.src = sketchFile;
                script.onload = () => {
                    // Wait for p5 to be ready
                    setTimeout(() => {
                        try {
                            // Bind global variables before creating p5 instance
                            window.sketchContainer = container;
                            window.sketchWidth = actualWidth;
                            window.sketchHeight = actualHeight;
                            Object.defineProperty(window, 'windowWidth', { value: actualWidth, writable: true });
                            Object.defineProperty(window, 'windowHeight', { value: actualHeight, writable: true });

                            // Create p5 instance that uses global functions but in container
                            const sketchInstance = new p5((p) => {
                                // Override createCanvas to use our container
                                const originalCreateCanvas = p.createCanvas;
                                p.createCanvas = function(w, h) {
                                    const canvas = originalCreateCanvas.call(this, w, h);
                                    if (container) {
                                        canvas.parent(container);
                                    }
                                    return canvas;
                                };

                                // Call global setup with p5 context if it exists
                                if (window.setup) {
                                    p.setup = function() {
                                        // Set p5 context for global functions
                                        window._p5Instance = p;
                                        window.createCanvas = p.createCanvas.bind(p);
                                        window.background = p.background.bind(p);
                                        window.fill = p.fill.bind(p);
                                        window.stroke = p.stroke.bind(p);
                                        window.strokeWeight = p.strokeWeight.bind(p);
                                        window.noStroke = p.noStroke.bind(p);
                                        window.noFill = p.noFill.bind(p);
                                        window.ellipse = p.ellipse.bind(p);
                                        window.rect = p.rect.bind(p);
                                        window.line = p.line.bind(p);
                                        window.arc = p.arc ? p.arc.bind(p) : undefined;
                                        window.triangle = p.triangle ? p.triangle.bind(p) : undefined;
                                        window.quad = p.quad ? p.quad.bind(p) : undefined;
                                        window.point = p.point ? p.point.bind(p) : undefined;
                                        window.circle = p.circle ? p.circle.bind(p) : undefined;
                                        window.square = p.square ? p.square.bind(p) : undefined;
                                        window.beginShape = p.beginShape ? p.beginShape.bind(p) : undefined;
                                        window.endShape = p.endShape ? p.endShape.bind(p) : undefined;
                                        window.vertex = p.vertex ? p.vertex.bind(p) : undefined;
                                        window.text = p.text.bind(p);
                                        window.textFont = p.textFont.bind(p);
                                        window.textSize = p.textSize.bind(p);
                                        window.textStyle = p.textStyle ? p.textStyle.bind(p) : undefined;
                                        window.createVector = p.createVector.bind(p);
                                        window.random = p.random.bind(p);
                                        window.sin = Math.sin;
                                        window.cos = Math.cos;
                                        window.map = p.map.bind(p);
                                        window.degrees = p.degrees.bind(p);
                                        window.constrain = p.constrain ? p.constrain.bind(p) : ((x, a, b) => Math.max(a, Math.min(b, x)));
                                        window.abs = Math.abs;
                                        window.sqrt = Math.sqrt;
                                        window.pow = Math.pow;
                                        window.floor = Math.floor;
                                        window.ceil = Math.ceil;
                                        window.round = Math.round;
                                        window.mouseX = p.mouseX;
                                        window.mouseY = p.mouseY;
                                        window.pmouseX = p.pmouseX;
                                        window.pmouseY = p.pmouseY;
                                        window.width = p.width;
                                        window.height = p.height;
                                        window.dist = p.dist ? p.dist.bind(p) : ((x1, y1, x2, y2) => Math.sqrt((x2-x1)*(x2-x1) + (y2-y1)*(y2-y1)));
                                        window.color = p.color ? p.color.bind(p) : undefined;
                                        // Bind window dimensions
                                        Object.defineProperty(window, 'windowWidth', { value: actualWidth, writable: true });
                                        Object.defineProperty(window, 'windowHeight', { value: actualHeight, writable: true });
                                        window.PI = Math.PI;
                                        window.push = p.push.bind(p);
                                        window.pop = p.pop.bind(p);
                                        window.translate = p.translate.bind(p);
                                        window.rectMode = p.rectMode.bind(p);
                                        window.textAlign = p.textAlign.bind(p);
                                        // Bind p5 constants
                                        window.CENTER = p.CENTER;
                                        window.LEFT = p.LEFT;
                                        window.RIGHT = p.RIGHT;
                                        window.TOP = p.TOP;
                                        window.BOTTOM = p.BOTTOM;
                                        window.CORNER = p.CORNER;
                                        window.CORNERS = p.CORNERS;
                                        window.RADIUS = p.RADIUS;
                                        window.DEGREES = p.DEGREES;
                                        window.RADIANS = p.RADIANS;
                                        window.CLOSE = p.CLOSE;
                                        window.HALF_PI = p.HALF_PI;
                                        window.QUARTER_PI = p.QUARTER_PI;
                                        window.TWO_PI = p.TWO_PI;
                                        // Additional p5 Vector and utility functions
                                        window.Vector = p.Vector;
                                        window.radians = p.radians ? p.radians.bind(p) : (deg => deg * Math.PI / 180);
                                        window.tan = Math.tan;
                                        window.asin = Math.asin;
                                        window.acos = Math.acos;
                                        window.atan = Math.atan;
                                        window.atan2 = Math.atan2;
                                        window.min = Math.min;
                                        window.max = Math.max;
                                        window.randomGaussian = p.randomGaussian ? p.randomGaussian.bind(p) : undefined;

                                        window.setup.call(window);
                                    };
                                }

                                // Call global draw with p5 context if it exists
                                if (window.draw) {
                                    p.draw = function() {
                                        // Update mouse and canvas variables each frame
                                        window.mouseX = p.mouseX;
                                        window.mouseY = p.mouseY;
                                        window.pmouseX = p.pmouseX;
                                        window.pmouseY = p.pmouseY;
                                        window.width = p.width;
                                        window.height = p.height;

                                        window.draw.call(window);
                                    };
                                }

                                // Copy other event functions
                                if (window.mousePressed) p.mousePressed = window.mousePressed;
                                if (window.keyPressed) p.keyPressed = window.keyPressed;
                                if (window.mouseMoved) p.mouseMoved = window.mouseMoved;
                                if (window.mouseDragged) p.mouseDragged = window.mouseDragged;
                                if (window.mouseReleased) p.mouseReleased = window.mouseReleased;
                            });

                            resolve(sketchInstance);
                        } catch (error) {
                            console.error('Error creating p5 instance:', error);
                            reject(error);
                        }
                    }, 100);
                };
                script.onerror = () => {
                    console.error(`Failed to load ${sketchFile}`);
                    reject(new Error(`Failed to load ${sketchFile}`));
                };
                script.dataset.p5Sketch = 'true';
                document.body.appendChild(script);
            } catch (error) {
                reject(error);
            }
        });
    }

    static cleanupSketch(instance) {
        // Remove old p5 instance if passed
        if (instance && typeof instance.remove === 'function') {
            instance.remove();
        }

        // Remove any previous script tags loaded for p5 sketches
        document.querySelectorAll('script[data-p5-sketch="true"]').forEach(script => {
            script.remove();
        });

        // Clean up old global p5 handlers
        ['setup', 'draw', 'mousePressed', 'mouseMoved', 'mouseDragged', 'mouseReleased', 'keyPressed', 'keyTyped'].forEach(fn => {
            if (window[fn]) {
                try {
                    delete window[fn];
                } catch (e) {
                    window[fn] = undefined;
                }
            }
        });

        // Remove any p5 UI elements
        const p5Buttons = document.querySelectorAll('button[class*="p5"]');
        p5Buttons.forEach(btn => btn.remove());

        const p5Sliders = document.querySelectorAll('input[type="range"]');
        p5Sliders.forEach(slider => slider.remove());
    }
}

// Make available globally
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SketchWrapper };
}