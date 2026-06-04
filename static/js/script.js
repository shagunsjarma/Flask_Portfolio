document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-in-out',
        delay: 50
    });

    // 2. Reading Progress Bar
    const readingBar = document.getElementById('reading-bar');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (readingBar) {
            readingBar.style.width = scrolled + '%';
        }
    });

    // 3. Neural Network Particle Backdrop
    const canvas = document.getElementById('neural-grid');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 120 };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 2 + 1;
                this.baseX = this.x;
                this.baseY = this.y;
                this.density = (Math.random() * 30) + 1;
                this.vx = (Math.random() * 0.6) - 0.3;
                this.vy = (Math.random() * 0.6) - 0.3;
            }

            draw() {
                ctx.fillStyle = 'rgba(99, 102, 241, 0.45)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }

            update() {
                // Drift animation
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off boundaries
                if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
                if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

                // Mouse interaction (repulsion/attraction effect)
                if (mouse.x != null && mouse.y != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let forceDirectionX = dx / distance;
                        let forceDirectionY = dy / distance;
                        let maxDistance = mouse.radius;
                        let force = (maxDistance - distance) / maxDistance;
                        let directionX = forceDirectionX * force * this.density * 0.3;
                        let directionY = forceDirectionY * force * this.density * 0.3;

                        this.x -= directionX;
                        this.y -= directionY;
                    }
                }
            }
        }

        const initParticles = () => {
            particles = [];
            // Dynamically scale particle count based on screen size
            const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 110);
            for (let i = 0; i < numberOfParticles; i++) {
                let x = Math.random() * canvas.width;
                let y = Math.random() * canvas.height;
                particles.push(new Particle(x, y));
            }
        };

        const connectParticles = () => {
            let opacityValue = 1;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 115) {
                        opacityValue = 1 - (distance / 115);
                        ctx.strokeStyle = `rgba(20, 184, 166, ${opacityValue * 0.16})`; // secondary theme teal glow
                        ctx.lineWidth = 0.85;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', (event) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        });
        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        resizeCanvas();
        animate();
    }

    // 4. Custom Typewriter Animation
    const typewriter = document.getElementById('typewriter');
    if (typewriter) {
        const phrases = ["Machine Learning Engineer", "GenAI & NLP Developer", "MLOps Automation Architect"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 120;

        const typeEffect = () => {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typewriter.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                delay = 55; // faster deletion
            } else {
                typewriter.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                delay = 110; // normal typing speed
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                // Pause at the end of the phrase
                delay = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 500; // brief pause before next word
            }

            setTimeout(typeEffect, delay);
        };

        setTimeout(typeEffect, 400);
    }

    // 5. Skills Progress Metric Observer & Trigger
    // Define specific skill levels aligned to Shagun's expertise
    const skillLevels = {
        "Python": 95,
        "SQL": 85,
        "C#": 75,
        "JavaScript": 80,
        "OOP": 88,
        "Data structures": 82,
        
        "Scikit-learn": 92,
        "XGBoost": 90,
        "TensorFlow": 85,
        "Keras": 82,
        "Supervised & unsupervised learning": 93,
        "Feature engineering": 92,
        "Hyperparameter tuning": 88,
        "Cross-validation": 90,
        "Model evaluation (F1, ROC-AUC)": 92,
        "SHAP (explainability)": 84,

        "LangChain": 88,
        "Prompt engineering": 90,
        "RAG": 86,
        "LLM application development": 85,
        "Text classification": 92,
        "TF-IDF": 88,
        "Vector database concepts": 85,

        "MLflow": 82,
        "DVC": 78,
        "CI/CD": 85,
        "Docker": 80,
        "Model monitoring & drift detection": 84,
        "Automated retraining pipelines": 85,

        "Flask": 90,
        "FastAPI": 85,
        "RESTful API design": 88,

        "Microsoft Azure (AZ-900)": 85,

        "Git": 90,
        "Jupyter Notebook": 95,
        "Streamlit": 88,
        "VS Code": 92
    };

    const skillItems = document.querySelectorAll('.skill-item');
    if (skillItems.length > 0) {
        const observeSkills = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const percentSpan = entry.target.querySelector('.skill-percent');
                    const fillBar = entry.target.querySelector('.skill-bar-fill');
                    if (percentSpan && fillBar) {
                        const name = percentSpan.getAttribute('data-skill-name');
                        const targetVal = skillLevels[name] || 80; // default to 80% if unspecified
                        
                        // Set width
                        fillBar.style.width = targetVal + '%';
                        
                        // Count up numerical percentage representation
                        let currentVal = 0;
                        const duration = 1200; // ms
                        const steps = 30;
                        const increment = targetVal / steps;
                        const stepTime = duration / steps;
                        
                        const counter = setInterval(() => {
                            currentVal += increment;
                            if (currentVal >= targetVal) {
                                percentSpan.textContent = targetVal + '%';
                                clearInterval(counter);
                            } else {
                                percentSpan.textContent = Math.floor(currentVal) + '%';
                            }
                        }, stepTime);
                    }
                    observeSkills.unobserve(entry.target); // Trigger only once
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        skillItems.forEach(item => {
            observeSkills.observe(item);
        });
    }

    // 6. Interactive Form Submissions handler (Mocking visual confirmation)
    const contactForm = document.getElementById('portfolio-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `Sending... <span class="spinner-border spinner-border-sm ms-2" role="status" aria-hidden="true"></span>`;

            setTimeout(() => {
                submitBtn.innerHTML = `Success! <i class="bi bi-check-circle-fill ms-2"></i>`;
                submitBtn.classList.remove('btn-primary');
                submitBtn.classList.add('btn-success');

                // Render floating confirmation popup (gorgeous glass modal)
                const toast = document.createElement('div');
                toast.style.position = 'fixed';
                toast.style.bottom = '100px';
                toast.style.left = '50%';
                toast.style.transform = 'translateX(-50%) translateY(20px)';
                toast.style.background = 'rgba(20, 184, 166, 0.95)';
                toast.style.border = '1px solid rgba(255, 255, 255, 0.15)';
                toast.style.color = '#ffffff';
                toast.style.padding = '1rem 2rem';
                toast.style.borderRadius = '8px';
                toast.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.35)';
                toast.style.zIndex = '9999';
                toast.style.opacity = '0';
                toast.style.transition = 'all 0.4s ease';
                toast.style.fontSize = '0.9rem';
                toast.innerHTML = `<i class="bi bi-envelope-heart-fill me-2"></i> Thank you! Shagun will get back to you shortly.`;
                
                document.body.appendChild(toast);
                
                // Animate toast
                setTimeout(() => {
                    toast.style.opacity = '1';
                    toast.style.transform = 'translateX(-50%) translateY(0)';
                }, 100);

                setTimeout(() => {
                    toast.style.opacity = '0';
                    toast.style.transform = 'translateX(-50%) translateY(-20px)';
                    setTimeout(() => toast.remove(), 400);

                    // Restore submit button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('btn-success');
                    submitBtn.classList.add('btn-primary');
                    
                    contactForm.reset();
                }, 4000);

            }, 1500);
        });
    }

    // 7. Interactive CLI AI Terminal Widget Code
    const terminalToggle = document.getElementById('terminal-toggle');
    const terminalBox = document.getElementById('terminal-box');
    const terminalClose = document.getElementById('terminal-close');
    const terminalBody = document.getElementById('terminal-body');
    const terminalInput = document.getElementById('terminal-input');

    if (terminalToggle && terminalBox) {
        // Toggle terminal panel
        terminalToggle.addEventListener('click', () => {
            terminalBox.classList.toggle('active');
            if (terminalBox.classList.contains('active')) {
                terminalInput.focus();
            }
        });

        // Close button
        if (terminalClose) {
            terminalClose.addEventListener('click', () => {
                terminalBox.classList.remove('active');
            });
        }

        // Handle text CLI commands inputs
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = terminalInput.value.trim();
                if (query !== '') {
                    handleTerminalCommand(query);
                    terminalInput.value = '';
                }
            }
        });

        const printTerminalLine = (text, className = '') => {
            const line = document.createElement('div');
            line.className = `terminal-line ${className}`;
            line.innerHTML = text;
            terminalBody.appendChild(line);
            
            // Auto scroll container
            terminalBody.scrollTop = terminalBody.scrollHeight;
        };

        const handleTerminalCommand = (rawCommand) => {
            const cmd = rawCommand.toLowerCase();
            printTerminalLine(`\n<span class="terminal-prompt">></span> ${rawCommand}`, 'fw-bold text-white');

            // Quick typing simulated pause helper
            setTimeout(() => {
                if (cmd === 'help') {
                    printTerminalLine(`Available CLI Commands:`, 'text-info fw-bold');
                    printTerminalLine(`- <span class="text-success">about</span>: Details about Shagun's background.`);
                    printTerminalLine(`- <span class="text-success">skills</span>: Primary engineering expertise indicators.`);
                    printTerminalLine(`- <span class="text-success">projects</span>: Summarize active production systems.`);
                    printTerminalLine(`- <span class="text-success">contact</span>: Direct communication addresses.`);
                    printTerminalLine(`- <span class="text-success">resume</span>: Instruction to fetch resume.`);
                    printTerminalLine(`- <span class="text-success">clear</span>: Clear terminal console buffer.`);
                } else if (cmd === 'about') {
                    printTerminalLine(`Shagun Kumar Sharma holds an M-Tech from NIT Rourkela and boasts nearly 4 years of expertise inside ML deployment, working as a Senior Software Engineer at Capgemini. Focus areas include supervised models, NLP Pipelines, GenAI integration (RAG), and Jenkins automation pipelines.`);
                } else if (cmd === 'skills') {
                    printTerminalLine(`Engineering Core Competencies:`, 'text-secondary fw-bold');
                    printTerminalLine(`* Python, SQL, C#, JS (OOP & Data Structures)`);
                    printTerminalLine(`* Scikit-Learn, XGBoost, TensorFlow, Keras (Classification & Trees)`);
                    printTerminalLine(`* LangChain, Vector DBs, Prompt Engineering (Generative RAG)`);
                    printTerminalLine(`* MLOps: Docker, DVC, Jenkins CI/CD, MLflow Retraining`);

                } else if (cmd === 'projects') {
                    printTerminalLine(`Active Production Features:`, 'text-secondary fw-bold');
                    printTerminalLine(`1. <span class="text-warning fw-bold">Customer Churn Platform</span>: XGBoost F1 0.91 with SHAP metrics.`);
                    printTerminalLine(`2. <span class="text-warning fw-bold">NLP Ticket Router</span>: Neural router yielding 35% higher accuracy.`);
                    printTerminalLine(`3. <span class="text-warning fw-bold">GenAI Document RAG</span>: Semantic vector-embedded PDF assistant.`);
                    printTerminalLine(`4. <span class="text-warning fw-bold">AI Text-To-Dashboard</span>: Translates text into database SQL dashboards.`);
                    printTerminalLine(`5. <span class="text-warning fw-bold">MLOps Retrain Flow</span>: Automated model drift & CI/CD deployment.`);
                } else if (cmd === 'contact') {
                    printTerminalLine(`Reach out to Shagun:`, 'text-info');
                    printTerminalLine(`Email: <a href="mailto:shagunsharma029@gmail.com" class="text-success text-decoration-none">shagunsharma029@gmail.com</a>`);
                    printTerminalLine(`LinkedIn: <a href="https://www.linkedin.com/in/shagun-sharma-9a0309136/" target="_blank" class="text-success text-decoration-none">shagun-sharma</a>`);
                    printTerminalLine(`GitHub: <a href="https://github.com/shagunsjarma" target="_blank" class="text-success text-decoration-none">shagunsjarma</a>`);
                } else if (cmd === 'resume') {
                    printTerminalLine(`Click the <span class="text-info fw-bold">Download Resume</span> button in the home header banner, or access it directly at: <a href="/download_resume" class="text-success">shagun_resume.pdf</a>`);
                } else if (cmd === 'clear') {
                    terminalBody.innerHTML = `
                        <div class="terminal-line text-muted">Console buffer cleared. ShagunAI ready.</div>
                        <div class="terminal-line">Type <span class="text-info fw-bold">help</span> for commands.</div>
                    `;
                } else {
                    // Conversational Mock responses fallback for non-commands queries
                    let matched = false;
                    const responses = [
                        { keys: ['hello', 'hi', 'hey', 'yo'], reply: "Hello there! Ask me any questions about my expertise or type <b>help</b>." },
                        { keys: ['python', 'c#', 'sql', 'js'], reply: "I use Python daily for model training, REST APIs, and pipeline automation. C# and Javascript are excellent for integration work." },
                        { keys: ['nlp', 'text', 'email', 'classification'], reply: "NLP is one of my core focuses! I've developed custom classifier models using TF-IDF and TensorFlow to route thousands of messages." },
                        { keys: ['mlops', 'jenkins', 'docker', 'mlflow', 'dvc'], reply: "MLOps is critical for production! I specialize in automating retraining, model logging via MLflow, and Dockerized CI/CD builds via Jenkins." },
                        { keys: ['rag', 'llm', 'langchain', 'openai', 'generative', 'genai'], reply: "I build smart LLM agents and semantic RAG applications. I focus on vector search indexes, context chunking, and strict prompts." },
                        { keys: ['dashboard', 'text-to-dashboard', 'analytics', 'charts'], reply: "My AI Text-To-Dashboard project translates natural language to SQL queries and Plotly graphs using LangChain agentic schemas." },
                        { keys: ['nit', 'rourkela', 'm-tech', 'college', 'education'], reply: "I completed my M-Tech in NIT Rourkela (2020-2022). It provided me a strong theoretical background in high-performance structures." },
                        { keys: ['capgemini', 'experience', 'job', 'work'], reply: "I've been working as a Senior Software Engineer at Capgemini since Sept 2022. I'm focusing on end-to-end ML architectures and API structures." },
                        { keys: ['shagun', 'who are you', 'developer'], reply: "I am an interactive AI representative of Shagun Kumar Sharma, created to showcase his achievements in Machine Learning." }
                    ];

                    for (let item of responses) {
                        if (item.keys.some(k => cmd.includes(k))) {
                            printTerminalLine(item.reply);
                            matched = true;
                            break;
                        }
                    }

                    if (!matched) {
                        printTerminalLine(`Command or prompt not recognized: "${rawCommand}".`);
                        printTerminalLine(`Type <span class="text-info fw-bold">help</span> to view all CLI instructions, or check details in the resume!`);
                    }
                }
            }, 250);
        };
    }
});
