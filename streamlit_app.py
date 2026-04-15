import streamlit as st
import time
from config import EXPERIMENTS, findExperimentByKeywords

# Page config
st.set_page_config(
    page_title="🔬 Physics Simulation Lab",
    page_icon="🔬",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Initialize session state
if 'current_experiment' not in st.session_state:
    st.session_state.current_experiment = None
if 'matched_topic' not in st.session_state:
    st.session_state.matched_topic = None
if 'prompt_text' not in st.session_state:
    st.session_state.prompt_text = ""
if 'show_prompt_editor' not in st.session_state:
    st.session_state.show_prompt_editor = False
if 'fullscreen_mode' not in st.session_state:
    st.session_state.fullscreen_mode = False
if 'simulation_running' not in st.session_state:
    st.session_state.simulation_running = False

# Custom CSS for styling
st.markdown("""
<style>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }
    
    :root {
        --primary-color: #6C5CE7;
        --secondary-color: #A29BFE;
        --success-color: #00B894;
        --text-dark: #2D3436;
        --text-light: #636E72;
        --light-bg: #F5F7FA;
        --border-color: #DFE6E9;
    }
    
    body {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .app-header {
        text-align: center;
        padding: 30px 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 12px;
        margin-bottom: 30px;
    }
    
    .app-header h1 {
        font-size: 2.5rem;
        margin-bottom: 10px;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }
    
    .subtitle {
        font-size: 1.1rem;
        opacity: 0.95;
    }
    
    .section-header {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
        font-weight: 600;
        font-size: 1.2rem;
    }
    
    .step-number {
        font-size: 1.5rem;
        margin-right: 10px;
    }
    
    .card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        margin-bottom: 20px;
    }
    
    .button-group {
        display: flex;
        gap: 10px;
        margin-top: 15px;
    }
    
    .match-badge {
        background: #e3f2fd;
        border-left: 4px solid #2196F3;
        padding: 12px;
        border-radius: 6px;
        margin: 10px 0;
    }
    
    .match-success {
        color: #00B894;
        font-weight: 600;
    }
    
    .match-error {
        color: #E17055;
        font-weight: 600;
    }
    
    .agent-thinking {
        text-align: center;
        padding: 20px;
        background: #f5f5f5;
        border-radius: 8px;
        margin: 15px 0;
    }
    
    .thinking-message {
        font-size: 1.1rem;
        color: #667eea;
        font-weight: 500;
        animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    .canvas-container {
        width: 100%;
        height: 600px;
        background: #f5f5f5;
        border-radius: 8px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .empty-state {
        text-align: center;
        padding: 60px 20px;
        color: #999;
    }
    
    .empty-icon {
        font-size: 4rem;
        margin-bottom: 20px;
    }
</style>
""", unsafe_allow_html=True)

# Header
st.markdown("""
<div class="app-header">
    <h1>🔬 Physics Simulation Lab</h1>
    <p class="subtitle">Khám phá thế giới vật lý qua mô phỏng tương tác</p>
</div>
""", unsafe_allow_html=True)

# Main layout
if not st.session_state.fullscreen_mode:
    left_col, right_col = st.columns([1.2, 1.8])
    
    # ===== LEFT PANEL: Input & Agent =====
    with left_col:
        # Step 1: User Input
        st.markdown("""
        <div class="section-header">
            <span class="step-number">1️⃣</span>
            <span>Mô tả thí nghiệm của bạn</span>
        </div>
        """, unsafe_allow_html=True)
        
        experiment_input = st.text_area(
            "Hãy mô tả thí nghiệm bạn muốn thực hiện",
            placeholder="Ví dụ: Tôi muốn mô phỏng một con lắc kim loại bị đẩy bởi nam châm...",
            height=100,
            label_visibility="collapsed"
        )
        
        col1, col2 = st.columns([1, 1])
        with col1:
            analyze_btn = st.button("Phân tích 🤖", use_container_width=True, key="analyze_btn")
        
        # Step 2: Agent Thinking
        if analyze_btn or st.session_state.matched_topic is not None:
            st.markdown("""
            <div class="section-header">
                <span class="step-number">2️⃣</span>
                <span>Scripting Agent đang suy luận...</span>
            </div>
            """, unsafe_allow_html=True)
            
            if analyze_btn and experiment_input.strip():
                # Simulate thinking
                thinking_placeholder = st.empty()
                
                thinking_messages = [
                    'Đang phân tích mô tả...',
                    'Tìm kiếm thí nghiệm phù hợp...',
                    'So sánh từ khóa...',
                    'Tìm thấy thí nghiệm!'
                ]
                
                for msg in thinking_messages:
                    with thinking_placeholder.container():
                        st.markdown(f"""
                        <div class="agent-thinking">
                            <p class="thinking-message">{msg}</p>
                        </div>
                        """, unsafe_allow_html=True)
                    time.sleep(0.6)
                
                # Find matching experiment
                st.session_state.current_experiment = findExperimentByKeywords(experiment_input)
                
                if st.session_state.current_experiment:
                    st.session_state.matched_topic = st.session_state.current_experiment
                    st.session_state.prompt_text = st.session_state.current_experiment.scenario
                else:
                    st.session_state.matched_topic = "not_found"
                    st.session_state.prompt_text = '''Không tìm thấy thí nghiệm phù hợp với mô tả của bạn.

**Gợi ý:** Hãy thử mô tả khác như:
- "con lắc bị đẩy bởi nam châm"
- "đũa nhiễm điện hút giấy"
- "đun nước đến khi sôi"'''
                
                thinking_placeholder.empty()
                st.rerun()
            
            # Show match result
            if st.session_state.matched_topic:
                if st.session_state.matched_topic != "not_found":
                    st.markdown(f"""
                    <div class="match-badge">
                        <span class="match-success">✅ Tìm thấy: "{st.session_state.matched_topic.title}"</span>
                        <p>{st.session_state.matched_topic.description}</p>
                    </div>
                    """, unsafe_allow_html=True)
                else:
                    st.markdown("""
                    <div class="match-badge">
                        <span class="match-error">❌ Không tìm thấy thí nghiệm phù hợp</span>
                        <p>Vui lòng thử mô tả khác hoặc để nguyên prompt.</p>
                    </div>
                    """, unsafe_allow_html=True)
        
        # Step 3: Prompt Editor
        if st.session_state.matched_topic is not None:
            st.markdown("""
            <div class="section-header">
                <span class="step-number">3️⃣</span>
                <span>Kịch bản thí nghiệm</span>
            </div>
            """, unsafe_allow_html=True)
            
            prompt_editor = st.text_area(
                "Kịch bản thí nghiệm (dễ hiểu cho mọi người)",
                value=st.session_state.prompt_text,
                height=250,
                label_visibility="collapsed",
                key="prompt_editor"
            )
            
            col1, col2, col3 = st.columns(3)
            with col1:
                if st.button("Đặt lại 🔄", use_container_width=True, key="reset_btn"):
                    if st.session_state.current_experiment:
                        st.session_state.prompt_text = st.session_state.current_experiment.scenario
                        st.rerun()
            
            with col3:
                if st.button("Chạy mô phỏng 🚀", use_container_width=True, key="submit_btn", type="primary"):
                    st.session_state.prompt_text = prompt_editor
                    st.session_state.simulation_running = True
                    st.session_state.fullscreen_mode = True
                    st.rerun()
    
    # ===== RIGHT PANEL: Simulation =====
    with right_col:
        st.markdown("""
        <div class="section-header">
            <span>📺 Mô phỏng trực tiếp</span>
        </div>
        """, unsafe_allow_html=True)
        
        if st.session_state.simulation_running and st.session_state.current_experiment:
            st.markdown(f"""
            <div class="canvas-container" id="p5-container">
                <p>Đang khởi tạo mô phỏng: <b>{st.session_state.current_experiment.title}</b></p>
            </div>
            """, unsafe_allow_html=True)
            
            # Load and embed p5.js sketch
            sketch_file = st.session_state.current_experiment.file
            
            # Read sketch file and embed in HTML
            try:
                with open(sketch_file, 'r', encoding='utf-8') as f:
                    sketch_code = f.read()
                
                # Create HTML with p5.js
                html_code = f"""
                <html>
                <head>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/p5.min.js"></script>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/addons/p5.sound.min.js"></script>
                    <style>
                        body {{ margin: 0; padding: 0; overflow: hidden; }}
                        canvas {{ display: block; }}
                    </style>
                </head>
                <body>
                    <script>
                        // Global variables for sketch
                        window.sketchWidth = window.innerWidth;
                        window.sketchHeight = window.innerHeight;
                        
                        // Bind p5 global functions
                        const p5Globals = ['CENTER', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM', 'CORNER', 'CORNERS'];
                        p5Globals.forEach(name => {{
                            if (p5[name] !== undefined) {{
                                window[name] = p5[name];
                            }}
                        }});
                        
                        // Bind p5 utility functions
                        window.random = (p5.prototype.random || Math.random).bind(p5.prototype);
                        window.textFont = (p5.prototype.textFont || function(){{}}).bind(p5.prototype);
                        window.Vector = p5.Vector;
                        window.createVector = p5.prototype.createVector.bind(p5.prototype);
                        
                        // Sketch code
                        {sketch_code}
                        
                        // Start p5 instance
                        window.p5Instance = new p5();
                    </script>
                </body>
                </html>
                """
                
                # Embed HTML component
                st.components.v1.html(html_code, height=600, scrolling=False)
                
            except Exception as e:
                st.error(f"Lỗi tải file sketch: {e}")
        else:
            st.markdown("""
            <div class="empty-state">
                <div class="empty-icon">🎬</div>
                <h3>Thí nghiệm của bạn sẽ hiển thị tại đây</h3>
                <p>Nhập mô tả và bấm "Phân tích" để bắt đầu</p>
            </div>
            """, unsafe_allow_html=True)

# Fullscreen mode
else:
    if st.session_state.simulation_running and st.session_state.current_experiment:
        # Exit fullscreen button
        col1, col2 = st.columns([10, 1])
        with col2:
            if st.button("✕", key="exit_fullscreen"):
                st.session_state.fullscreen_mode = False
                st.session_state.simulation_running = False
                st.rerun()
        
        st.markdown(f"### 🎯 Đang chạy: {st.session_state.current_experiment.title}")
        
        sketch_file = st.session_state.current_experiment.file
        
        try:
            with open(sketch_file, 'r', encoding='utf-8') as f:
                sketch_code = f.read()
            
            html_code = f"""
            <html>
            <head>
                <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/p5.min.js"></script>
                <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/addons/p5.sound.min.js"></script>
                <style>
                    body {{ margin: 0; padding: 0; overflow: hidden; background: #f5f5f5; }}
                    canvas {{ display: block; }}
                </style>
            </head>
            <body>
                <script>
                    // Global variables for sketch
                    window.sketchWidth = window.innerWidth;
                    window.sketchHeight = window.innerHeight - 100;
                    
                    // Bind p5 global functions
                    const p5Globals = ['CENTER', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM', 'CORNER', 'CORNERS'];
                    p5Globals.forEach(name => {{
                        if (p5[name] !== undefined) {{
                            window[name] = p5[name];
                        }}
                    }});
                    
                    // Sketch code
                    {sketch_code}
                    
                    // Start p5 instance
                    window.p5Instance = new p5();
                </script>
            </body>
            </html>
            """
            
            st.components.v1.html(html_code, height=900, scrolling=False)
            
            # Hint for exit
            st.markdown("*Nhấn nút ✕ ở trên để thoát toàn màn hình*")
            
        except Exception as e:
            st.error(f"Lỗi tải file sketch: {e}")
            if st.button("Quay lại", key="back_btn"):
                st.session_state.fullscreen_mode = False
                st.session_state.simulation_running = False
                st.rerun()
