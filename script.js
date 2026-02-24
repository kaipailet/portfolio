document.addEventListener('DOMContentLoaded', () => {

    // Custom Cursor Logic Optimized
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let outlineX = mouseX;
    let outlineY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // Dot follows instantly via transform (hardware accelerated)
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        cursorDot.style.left = '0px';
        cursorDot.style.top = '0px';
    });

    function animateCursor() {
        let distX = mouseX - outlineX;
        let distY = mouseY - outlineY;
        outlineX += distX * 0.15; // smoothness
        outlineY += distY * 0.15;

        cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
        cursorOutline.style.left = '0px';
        cursorOutline.style.top = '0px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects for cursor
    const interactiveElements = document.querySelectorAll('a, .portfolio-item, button');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hover-target'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hover-target'));
    });

    // Global pause for heavy canvases when off-screen
    let isBgVisible = true;
    let isHeroVisible = true;
    const canvasObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.target.id === 'bg-canvas') isBgVisible = entry.isIntersecting;
            if (entry.target.id === 'hero-text-canvas') isHeroVisible = entry.isIntersecting;
        });
    }, { rootMargin: '100px' });

    // Sophisticated Background Animation (Flow Field)
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        canvasObserver.observe(canvas);
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        }

        function initParticles() {
            particles = [];
            const count = Math.floor(width * 0.03); // Reduced particle count for performance
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: 0,
                    vy: 0,
                    size: Math.random() * 2 + 0.5,
                    life: Math.random() * 100
                });
            }
        }

        window.addEventListener('resize', resize);
        resize();

        let lastDraw = 0;
        function draw(time) {
            if (!isBgVisible) {
                requestAnimationFrame(draw);
                return;
            }
            // Cap at ~30 FPS for background to save CPU/GPU overhead
            if (time - lastDraw < 33) {
                requestAnimationFrame(draw);
                return;
            }
            lastDraw = time;
            // Trail effect
            ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';

            particles.forEach(p => {
                // Flow field logic (Perlin-ish)
                const angle = (p.x * 0.005) + (p.y * 0.005) + (Date.now() * 0.0002);

                p.vx += Math.cos(angle) * 0.05;
                p.vy += Math.sin(angle) * 0.05;

                p.vx *= 0.99;
                p.vy *= 0.99;

                p.x += p.vx;
                p.y += p.vy;

                // Wrap around
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(draw);
        }
        draw();
    }

    // Modal Logic
    const modal = document.getElementById("project-modal");
    const modalImg = document.getElementById("modal-iframe");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalStepsContent = document.getElementById("modal-steps-content");
    const modalTools = document.getElementById("modal-tools");
    const modalStoryboard = document.getElementById("modal-storyboard-content");
    const span = document.getElementsByClassName("close-modal")[0];

    // Tool mapping based on keywords in description/steps
    function getTools(text) {
        let tools = [];
        if (text.includes('After Effects')) tools.push('After Effects');
        if (text.includes('Cavalry')) tools.push('Cavalry');
        if (text.includes('Illustrator') || text.includes('Vector')) tools.push('Illustrator');
        if (text.includes('JS') || text.includes('JavaScript')) tools.push('JavaScript');
        if (text.includes('Premire')) tools.push('Premiere Pro');
        if (tools.length === 0) tools.push('Motion Design');
        return tools;
    }

    // Generate storyboard steps based on project type
    function getStoryboard(title) {
        return `
            <div class="storyboard-frame">
                <span class="sb-step">1. Concept</span>
                <span class="sb-desc">Sketching the core idea & motion verification.</span>
            </div>
            <div class="storyboard-frame">
                <span class="sb-step">2. Design</span>
                <span class="sb-desc">Creating assets in Illustrator/Photoshop.</span>
            </div>
             <div class="storyboard-frame">
                <span class="sb-step">3. Animation</span>
                <span class="sb-desc">Keyframing and polishing in AE/Cavalry.</span>
            </div>
        `;
    }

    // Add click event to all visual containers to open modal
    document.querySelectorAll('.visual-container').forEach(container => {
        container.style.cursor = 'pointer';
        container.title = "Click to view full screen project details";

        container.addEventListener('click', function () {
            // Find parent case study item
            const caseItem = this.closest('.case-study-item');
            if (!caseItem) return;

            // Extract data
            const title = caseItem.querySelector('h2').innerText;
            const desc = caseItem.querySelector('.case-desc').innerText;
            const steps = caseItem.querySelector('.case-steps').innerHTML;

            const loadedIframe = this.querySelector('iframe');
            const hint = this.querySelector('.hover-play-hint');
            const iframeSrc = loadedIframe ? loadedIframe.src : (hint ? hint.getAttribute('data-iframe-src') : '');

            // Populate modal
            modal.style.display = "block";
            modalTitle.innerText = title;
            modalDesc.innerText = desc;
            modalStepsContent.innerHTML = steps;

            // Populate Tools
            const tools = getTools(desc + steps); // Scan text for tool names
            modalTools.innerHTML = tools.map(t => `<span class="tool-badge">${t}</span>`).join('');

            // Populate Storyboard
            modalStoryboard.innerHTML = getStoryboard(title);

            // Destroy any hover iframes to prevent extreme lag
            document.querySelectorAll('.hover-play-hint iframe, .visual-container iframe').forEach(ifr => ifr.remove());

            // Set Iframe
            modalImg.src = iframeSrc;

            document.body.style.overflow = "hidden"; // Disable scroll
        });

        // Dynamically load heavy iframes only on hover to prevent browser crash
        container.addEventListener('mouseenter', function () {
            const hint = this.querySelector('.hover-play-hint');
            if (hint && !this.querySelector('iframe')) {
                const iframe = document.createElement('iframe');
                iframe.src = hint.getAttribute('data-iframe-src');
                this.appendChild(iframe);
            }
        });

        container.addEventListener('mouseleave', function () {
            const iframe = this.querySelector('iframe');
            if (iframe) {
                iframe.remove();
            }
        });
    });

    span.onclick = function () {
        modal.style.display = "none";
        modalImg.removeAttribute('src'); // Completely unload iframe
        document.body.style.overflow = "auto"; // Enable scroll
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
            modalImg.removeAttribute('src');
            document.body.style.overflow = "auto";
        }
    }

    // Smooth Scroll for valid links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Fade in elements
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });

    // Custom observer callback logic
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        fadeInObserver.observe(section);
    });

    // Project Preview on Hover (4 seconds)
    const portfolioLinks = document.querySelectorAll('.portfolio-item-link');

    portfolioLinks.forEach(link => {
        let timer;
        const thumb = link.querySelector('.portfolio-thumb');
        const href = link.getAttribute('href');

        // Only preview HTML projects (skip local files or non-web projects)
        if (href && href.includes('projects/') && href.endsWith('.html')) {

            link.addEventListener('mouseenter', () => {
                // Check if iframe already exists
                if (thumb.querySelector('iframe')) return;

                const iframe = document.createElement('iframe');
                iframe.src = href;
                iframe.className = 'preview-iframe';

                // Insert as first child to be behind overlay but inside thumb
                thumb.insertBefore(iframe, thumb.firstChild);

                // Remove after 4 seconds
                timer = setTimeout(() => {
                    if (width = thumb.contains(iframe)) {
                        iframe.remove();
                    }
                }, 4000);
            });

            link.addEventListener('mouseleave', () => {
                const iframe = thumb.querySelector('iframe');
                if (iframe) {
                    iframe.remove();
                }
                clearTimeout(timer);
            });
        }
    });

    // Hero Particle Text
    const heroTextCanvas = document.getElementById('hero-text-canvas');
    if (heroTextCanvas) {
        canvasObserver.observe(heroTextCanvas);
        const htx = heroTextCanvas.getContext('2d', { willReadFrequently: true });
        let hWidth, hHeight;
        let textParticles = [];
        let heroMouse = { x: null, y: null, radius: 80 };

        heroTextCanvas.addEventListener('mousemove', (e) => {
            const rect = heroTextCanvas.getBoundingClientRect();
            heroMouse.x = e.clientX - rect.left;
            heroMouse.y = e.clientY - rect.top;
        });
        heroTextCanvas.addEventListener('mouseleave', () => {
            heroMouse.x = null;
            heroMouse.y = null;
        });

        class TextParticle {
            constructor(x, y) {
                this.x = Math.random() * hWidth;
                this.y = Math.random() * hHeight;
                this.baseX = x;
                this.baseY = y;
                this.size = Math.random() * 1.2 + 0.4; // Finer particles for clear visibility
                this.density = (Math.random() * 20) + 1;
            }
            draw() {
                htx.fillStyle = 'rgba(255, 255, 255, 0.95)'; // White color
                htx.beginPath();
                htx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                htx.closePath();
                htx.fill();
            }
            update() {
                let dx = heroMouse.x - this.x;
                let dy = heroMouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < heroMouse.radius && heroMouse.x !== null) {
                    let forceDirectionX = dx / distance;
                    let forceDirectionY = dy / distance;
                    let force = (heroMouse.radius - distance) / heroMouse.radius;
                    let directionX = forceDirectionX * force * this.density;
                    let directionY = forceDirectionY * force * this.density;
                    this.x -= directionX;
                    this.y -= directionY;
                } else {
                    if (this.x !== this.baseX) {
                        this.x -= (this.x - this.baseX) / 10;
                    }
                    if (this.y !== this.baseY) {
                        this.y -= (this.y - this.baseY) / 10;
                    }
                }
            }
        }

        let initRAF;
        function initHeroText() {
            textParticles = [];
            hWidth = heroTextCanvas.width = heroTextCanvas.offsetWidth;
            hHeight = heroTextCanvas.height = heroTextCanvas.offsetHeight;

            htx.fillStyle = 'white';
            htx.textAlign = 'center';
            htx.textBaseline = 'middle';

            let fontSize = 200; // Start huge, scale down dynamically

            // Auto-scale to fit perfectly
            if (hWidth < 768) {
                // Split onto two lines for mobile
                htx.font = `bold ${fontSize}px "Cormorant Garamond", serif`;
                let w1 = htx.measureText('KALESHWAR').width;
                let w2 = htx.measureText('PANDEY').width;
                let maxW = Math.max(w1, w2);

                if (maxW > hWidth * 0.95) {
                    fontSize = fontSize * ((hWidth * 0.95) / maxW);
                    htx.font = `bold ${fontSize}px "Cormorant Garamond", serif`;
                }

                // Draw 2 lines
                htx.fillText('KALESHWAR', hWidth / 2, hHeight / 2 - fontSize * 0.55);
                htx.fillText('PANDEY', hWidth / 2, hHeight / 2 + fontSize * 0.55);
            } else {
                // One line for desktop
                htx.font = `bold ${fontSize}px "Cormorant Garamond", serif`;
                let textWidth = htx.measureText('KALESHWAR PANDEY').width;

                // Apply hard limit (approx max 160px for massive impact, or scale down if screen is narrow)
                let scaleRatio = (hWidth * 0.95) / textWidth;
                fontSize = Math.min(fontSize * scaleRatio, 160);

                htx.font = `bold ${fontSize}px "Cormorant Garamond", serif`;
                htx.fillText('KALESHWAR PANDEY', hWidth / 2, hHeight / 2);
            }

            const textData = htx.getImageData(0, 0, hWidth, hHeight);
            htx.clearRect(0, 0, hWidth, hHeight);

            // Responsive particle generation step (3 for desktop, 2 or 3 for mobile depending on size)
            let step = hWidth < 768 ? 2 : 3;
            for (let y = 0; y < textData.height; y += step) {
                for (let x = 0; x < textData.width; x += step) {
                    if (textData.data[(y * 4 * textData.width) + (x * 4) + 3] > 128) {
                        textParticles.push(new TextParticle(x, y));
                    }
                }
            }
        }

        window.addEventListener('resize', initHeroText);
        document.fonts.ready.then(initHeroText);

        function animateHeroText() {
            if (!isHeroVisible) {
                requestAnimationFrame(animateHeroText);
                return;
            }
            htx.clearRect(0, 0, hWidth, hHeight);
            for (let i = 0; i < textParticles.length; i++) {
                textParticles[i].draw();
                textParticles[i].update();
            }
            // Add slight glowing lines between very close text particles
            let opacityValue = 1;
            for (let a = 0; a < textParticles.length; a++) {
                for (let b = a + 1; b < textParticles.length; b++) { // Optimized to b = a + 1
                    let dx = textParticles[a].x - textParticles[b].x;
                    if (Math.abs(dx) > 11) continue; // Bounding box bailout
                    
                    let dy = textParticles[a].y - textParticles[b].y;
                    if (Math.abs(dy) > 11) continue; // Bounding box bailout
                    
                    let distanceSq = dx * dx + dy * dy;
                    if (distanceSq < 120) { // Shorter connection distance for clearer text
                        opacityValue = 1 - (distanceSq / 120);
                        htx.strokeStyle = `rgba(255, 255, 255, ${opacityValue * 0.15})`; // White glowing lines
                        htx.lineWidth = 0.8;
                        htx.beginPath();
                        htx.moveTo(textParticles[a].x, textParticles[a].y);
                        htx.lineTo(textParticles[b].x, textParticles[b].y);
                        htx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateHeroText);
        }

        // Initial setup timeout fallback if fonts load slowly
        setTimeout(initHeroText, 500);
        animateHeroText();
    }
});
