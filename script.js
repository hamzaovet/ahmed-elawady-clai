document.addEventListener('DOMContentLoaded', () => {
    // 1. Particle Background Implementation
    const initParticles = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const container = document.getElementById('particles');
        
        container.appendChild(canvas);
        
        let width, height, particles;
        
        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        
        window.addEventListener('resize', resize);
        resize();
        
        class Particle {
            constructor() {
                this.reset();
            }
            
            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                    this.reset();
                }
            }
            
            draw() {
                ctx.fillStyle = `rgba(197, 160, 89, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        particles = Array.from({ length: 80 }, () => new Particle());
        
        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        };
        
        animate();
    };
    
    // 2. Scroll Reveal Implementation
    const initScrollReveal = () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Once revealed, we can stop observing this element
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('[data-reveal]').forEach(el => {
            observer.observe(el);
        });
    };
    
    // 3. Parallax Effect for Hero Video and Content
    const initParallax = () => {
        const hero = document.querySelector('.hero');
        const video = document.querySelector('.video-container video');
        const content = document.querySelector('.hero-content');
        
        window.addEventListener('scroll', () => {
            const scroll = window.pageYOffset;
            if (scroll < window.innerHeight) {
                // Video slower movement
                if (video) video.style.transform = `translateY(${scroll * 0.4}px)`;
                // Content faster movement
                if (content) content.style.transform = `translateY(${scroll * 0.1}px)`;
                if (content) content.style.opacity = 1 - (scroll / (window.innerHeight * 0.8));
            }
        });
    };
    
    // 4. Ambient Glow Following Mouse
    const initAmbientGlow = () => {
        const glow = document.querySelector('.ambient-glow');
        
        window.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth) * 100;
            const y = (clientY / window.innerHeight) * 100;
            
            glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(15, 28, 46, 0.4) 0%, transparent 70%)`;
        });
    };
    
    // 5. Navbar Sticky Background
    const initNavbar = () => {
        const nav = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 50) {
                nav.style.background = 'rgba(0, 0, 0, 0.9)';
                nav.style.padding = '1rem 5%';
            } else {
                nav.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)';
                nav.style.padding = '1.5rem 5%';
            }
        });
    };

    // Initialize all modules
    initParticles();
    initScrollReveal();
    initParallax();
    initAmbientGlow();
    initNavbar();
});
