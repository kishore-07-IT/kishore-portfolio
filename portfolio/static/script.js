document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Particle Canvas Animation
    const canvas = document.getElementById("bg-canvas");
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // 2. Scroll Progress Bar
    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        document.getElementById("scroll-progress").style.width = `${progress}%`;
    });

    // 3. Typewriter Effect
    const words = ["Full Stack Developer", "Flutter Developer", "UI/UX Enthusiast"];
    let wordIdx = 0, charIdx = 0, isDeleting = false;
    const typewriterEl = document.getElementById("typewriter");

    function typeEffect() {
        const currentWord = words[wordIdx];
        
        if (isDeleting) {
            typewriterEl.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typewriterEl.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
        }

        if (!isDeleting && charIdx === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1800);
            return;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
        }

        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    typeEffect();

    // 4. Dark/Light Theme Toggle
    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        themeBtn.textContent = document.body.classList.contains("light-mode") ? "🌙" : "☀️";
    });

    // 5. Project Filtering Logic
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            projectCards.forEach(card => {
                if (filter === "all" || card.dataset.category === filter) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });

    // 6. Contact Form Logic (Saves to SQLite via Flask)
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const payload = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to send message");

            alert("Thank you! Your message has been sent successfully.");
            form.reset();
        } catch (err) {
            alert(err.message);
        }
    });
    });
