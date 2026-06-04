# Advanced AI & Machine Learning Portfolio

A premium, interactive, and high-fidelity portfolio website built for a Machine Learning and GenAI Engineer. It features a modern **Dark Glassmorphism** design system, custom interactive canvas backdrops, dynamic viewport scroll animations, and a simulated command-line AI terminal.

---

## ✨ Features

- **Dark Glassmorphism Interface**: Tailored obsidian layout (`#030712`) built with semi-transparent glass cards, glowing borders, custom scrollbars, and modern Google Fonts (`Outfit` and `Inter`).
- **Neural Network Canvas Backdrop**: A lightweight, high-performance HTML5 canvas particle connector system that reacts magnetically to mouse movements.
- **Viewport Scroll Triggers**: Features an `IntersectionObserver` that animates skill bars and counts numerical percentages from `0%` to their target levels once scrolled into view.
- **Interactive CLI Terminal Chatbot**: A floating terminal panel (`shagun-bot@ml-engineer:~$`) in the bottom-right corner allowing users to run CLI commands (`about`, `skills`, `projects`, `contact`, `resume`, `clear`) or chat conversationally about ML concepts.
- **Vertical Timelines**: Chronological, responsive vertical timeline nodes tracking professional experience and academic credentials.
- **Contact Toast Feedback**: An asynchronous submit interceptor providing glassmorphic success messages without page reloads.

---

## 📂 Project Structure

```text
portfolio/
├── app.py                  # Flask entry point and resume serving routes
├── skills_data.py          # Structured dictionary of ML, MLOps, & Cloud skills
├── requirements.txt        # Backend dependencies
├── .gitignore              # Ignores byte-caches, venv, and IDE files
├── templates/
│   └── index.html          # Main HTML structure with terminal widget markup
└── static/
    ├── css/
    │   └── custom.css      # Dark glassmorphism rules, timeline nodes, terminal UI
    ├── js/
    │   └── script.js       # Canvas particles, typewriter, skill observers, terminal CLI parser
    ├── image/
    │   ├── image.png       # Header navigation logo
    │   └── pro.png         # Profile photo
    └── resume/
        └── Resume.pdf      # Downloadable resume
```

---

## 🛠️ Local Installation & Run

### Prerequisites
- Python 3.8 or higher installed on your system.

### Steps
1. **Clone the repository**:
   ```bash
   git clone https://github.com/shagunsjarma/portfolio.git
   cd portfolio
   ```

2. **Create and activate a virtual environment**:
   * **Windows**:
     ```powershell
     python -m venv .venv
     .venv\Scripts\activate
     ```
   * **macOS/Linux**:
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Verify the Resume PDF**:
   Ensure your downloadable resume is saved inside `static/resume/Resume.pdf`.

5. **Start the Flask server**:
   ```bash
   python app.py
   ```

6. **Preview in browser**:
   Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your web browser.

---

## ☁️ Deployment Recommendations

For free production hosting, you can use:

### Option A: Flask Backend on Render (Free)
1. Push your code to GitHub.
2. Log into [Render](https://render.com/) and create a new **Web Service** connected to your repository.
3. Configure settings:
   - **Environment**: `Python`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app` (Note: requires adding `gunicorn` to `requirements.txt`).

### Option B: Convert to Static HTML (Vercel / Netlify / GitHub Pages)
Since the portfolio functions as a single-page application, you can compile the Jinja variables into a flat HTML file and host it as a static page:
1. Save the compiled HTML page as `index.html` at the root.
2. Host on **Vercel** or **GitHub Pages** for instant loading, zero cold-starts, and global CDN delivery.