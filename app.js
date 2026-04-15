// Suppress harmless Chrome extension runtime errors
window.addEventListener('unhandledrejection', event => {
    if (event.reason && event.reason.message && event.reason.message.includes('runtime')) {
        event.preventDefault();
    }
});

// Main Application Logic
class PhysicsSimulationApp {
    constructor() {
        this.currentExperiment = null;
        this.messageIndex = 0;
        this.thinkingMessages = [
            'Đang phân tích mô tả...',
            'Tìm kiếm thí nghiệm phù hợp...',
            'So sánh từ khóa...',
            'Tìm thấy thí nghiệm!'
        ];
        
        this.simulatorMessages = [
            'Đang sinh code mô phỏng...',
            'Áp dụng logic vật lý...',
            'Khởi tạo môi trường...',
            'Sẵn sàng để chạy!'
        ];

        this.initEventListeners();
    }

    initEventListeners() {
        // Analyze button
        document.getElementById('analyzeBtn').addEventListener('click', () => {
            this.handleAnalyze();
        });

        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetPrompt();
        });

        // Submit button
        document.getElementById('submitBtn').addEventListener('click', () => {
            this.handleSubmit();
        });

        // Fullscreen close button
        document.getElementById('fullscreenCloseBtn').addEventListener('click', () => {
            this.exitFullscreen();
        });

        // ESC key to exit fullscreen
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.body.classList.contains('fullscreen-mode')) {
                this.exitFullscreen();
            }
        });

        // Enter in textarea
        document.getElementById('experimentInput').addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.handleAnalyze();
            }
        });
    }

    async handleAnalyze() {
        const input = document.getElementById('experimentInput').value.trim();
        
        if (!input) {
            alert('Vui lòng nhập mô tả thí nghiệm!');
            return;
        }

        // Hide empty state
        document.getElementById('emptyState').style.display = 'none';

        // Show agent section and simulate thinking
        document.getElementById('agentSection').style.display = 'block';
        document.getElementById('promptSection').style.display = 'none';
        document.getElementById('simulationSection').style.display = 'none';
        document.getElementById('simulatorThinking').style.display = 'none';

        // Simulate thinking
        await this.simulateAgentThinking();

        // Find matching experiment
        this.currentExperiment = findExperimentByKeywords(input);

        if (this.currentExperiment) {
            // Show match result
            document.getElementById('matchResult').style.display = 'block';
            document.getElementById('matchedTopic').textContent = 
                `✅ Tìm thấy: "${this.currentExperiment.title}" (${this.currentExperiment.description})`;
            
            // Load prompt into editor
            document.getElementById('promptEditor').value = this.currentExperiment.fullPrompt;

            // Show prompt section after 1 second
            setTimeout(() => {
                document.getElementById('promptSection').style.display = 'block';
            }, 1000);
        } else {
            document.getElementById('matchResult').style.display = 'block';
            document.getElementById('matchedTopic').innerHTML = 
                '❌ Không tìm thấy thí nghiệm phù hợp. Vui lòng thử mô tả khác hoặc để nguyên prompt.';
            document.getElementById('promptEditor').value = 'Nhập prompt tùy chỉnh tại đây...';
            
            setTimeout(() => {
                document.getElementById('promptSection').style.display = 'block';
            }, 1000);
        }
    }

    async simulateAgentThinking() {
        const messageEl = document.getElementById('thinkingMessage');
        
        // Cycle through messages with delays
        for (let i = 0; i < this.thinkingMessages.length; i++) {
            await this.delay(600);
            messageEl.textContent = this.thinkingMessages[i];
        }

        // Final thinking
        await this.delay(800);
        messageEl.textContent = 'Prompt đã sẵn sàng!';
    }

    resetPrompt() {
        if (this.currentExperiment) {
            document.getElementById('promptEditor').value = this.currentExperiment.fullPrompt;
        }
    }

    async handleSubmit() {
        const prompt = document.getElementById('promptEditor').value.trim();
        
        if (!prompt) {
            alert('Vui lòng nhập prompt!');
            return;
        }

        // Hide sections
        document.getElementById('promptSection').style.display = 'none';
        document.getElementById('simulationSection').style.display = 'none';
        document.getElementById('emptyState').style.display = 'none';

        // Show simulator thinking
        document.getElementById('simulatorThinking').style.display = 'flex';
        const simulatorMsg = document.getElementById('simulatorMessage');

        // Simulate simulator thinking
        for (let i = 0; i < this.simulatorMessages.length; i++) {
            await this.delay(800);
            simulatorMsg.textContent = this.simulatorMessages[i];
        }

        // Run simulation
        document.getElementById('simulatorThinking').style.display = 'none';
        await this.runSimulation();
    }

    async runSimulation() {
        if (!this.currentExperiment) {
            alert('Vui lòng chọn một thí nghiệm trước!');
            return;
        }

        // Enter fullscreen mode
        this.enterFullscreen();

        // Show simulation section
        document.getElementById('simulationSection').style.display = 'block';

        // Get the correct sketch file
        const sketchFile = this.currentExperiment.file;
        
        // Update simulation info
        document.getElementById('simulationInfo').textContent = 
            `🎯 Đang chạy: ${this.currentExperiment.title} (${sketchFile})`;

        // Dynamically load and run the sketch
        await this.loadAndRunSketch(sketchFile);
    }

    enterFullscreen() {
        console.log('📺 Entering fullscreen mode...');
        document.body.classList.add('fullscreen-mode');
    }

    exitFullscreen() {
        console.log('📺 Exiting fullscreen mode...');
        document.body.classList.remove('fullscreen-mode');
    }

    async loadAndRunSketch(sketchFile) {
        const canvasContainer = document.querySelector('.canvas-container');

        // Get container dimensions with delay to ensure layout is calculated
        await this.delay(100);

        let containerWidth = 600;
        let containerHeight = 500;

        if (canvasContainer) {
            containerWidth = canvasContainer.offsetWidth - 20;
            containerHeight = canvasContainer.offsetHeight - 20;
        }

        // Ensure minimum size
        containerWidth = Math.max(containerWidth, 400);
        containerHeight = Math.max(containerHeight, 300);

        console.log(`🎬 Loading sketch: ${sketchFile} with size ${containerWidth}x${containerHeight}`);

        // Remove old p5 instance if exists
        if (window.p5Sketch) {
            try {
                console.log('🗑️ Removing old p5 instance...');
                window.p5Sketch.remove();
                window.p5Sketch = null;
            } catch (e) {
                console.log('No previous p5 instance to remove');
            }
        }

        // Remove old sketch script tags
        document.querySelectorAll('script[data-sketch-script="true"]').forEach(script => {
            console.log('🗑️ Removing old sketch script...');
            script.remove();
        });

        // Clean up global sketch functions from previous load
        ['setup', 'draw', 'mousePressed', 'mouseMoved', 'mouseDragged', 'mouseReleased', 'keyPressed', 'keyTyped', 'resetPapers', 'drawMagnet', 'resetSim'].forEach(fn => {
            if (window[fn]) {
                try {
                    delete window[fn];
                } catch (e) {
                    window[fn] = undefined;
                }
            }
        });

        // Store sketch dimensions globally for sketch to access
        window.sketchWidth = containerWidth;
        window.sketchHeight = containerHeight;

        // Create and load sketch script
        const script = document.createElement('script');
        script.src = sketchFile;
        script.dataset.sketchScript = 'true';
        script.onload = () => {
            // After script loads, create p5 instance to detect setup() and draw()
            console.log(`✅ Sketch script '${sketchFile}' loaded, initializing p5 instance...`);
            setTimeout(() => {
                try {
                    // Remove old p5 instance if exists
                    if (window.p5Sketch) {
                        window.p5Sketch.remove();
                    }
                    
                    // Start new p5 instance which will auto-detect setup/draw from global scope
                    console.log('🚀 Creating new p5() instance...');
                    window.p5Sketch = new p5();
                    console.log('✨ p5 instance created successfully!');
                    
                    // Move canvas into container (p5 default appends to body)
                    const canvas = document.querySelector('canvas');
                    const container = document.getElementById('p5-container');
                    console.log('🎨 Moving canvas to container...', {canvas, container});
                    
                    if (canvas && container) {
                        // Clear container and append canvas
                        container.innerHTML = '';
                        container.appendChild(canvas);
                        
                        // Make canvas fit container
                        canvas.style.display = 'block';
                        canvas.style.width = '100%';
                        canvas.style.height = '100%';
                        console.log('✅ Canvas moved and styled successfully!');
                    } else {
                        console.warn('⚠️ Canvas or container not found', {canvas, container});
                    }
                } catch (e) {
                    console.error('❌ Error initializing p5 instance:', e);
                }
            }, 100);
        };
        script.onerror = () => {
            console.error(`❌ Failed to load ${sketchFile}`);
            const container = document.getElementById('p5-container');
            container.innerHTML = `<p style="color: red; padding: 20px;">Lỗi tải file: ${sketchFile}</p>`;
        };
        document.body.appendChild(script);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new PhysicsSimulationApp();
    
    // Make app available globally for debugging
    window.physicsApp = app;
});

// Handle window resize for p5.js
window.addEventListener('resize', () => {
    if (window.resizeCanvas) {
        // p5.js resizeCanvas function if available
        const container = document.getElementById('p5-container');
        if (container && container.offsetWidth > 0) {
            resizeCanvas(container.offsetWidth - 20, container.offsetHeight - 20);
        }
    }
});
