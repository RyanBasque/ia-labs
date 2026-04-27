(function() {
    'use strict';

    // ===== THREE.JS PARTICLES =====
    function initHeroParticles() {
        const canvas = document.getElementById('hero-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Particles
        const particlesCount = window.innerWidth < 768 ? 300 : 600;
        const positions = new Float32Array(particlesCount * 3);
        const colors = new Float32Array(particlesCount * 3);
        const sizes = new Float32Array(particlesCount);

        const color1 = new THREE.Color(0xFFC300);
        const color2 = new THREE.Color(0xFF9500);

        for (let i = 0; i < particlesCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

            const mixedColor = color1.clone().lerp(color2, Math.random());
            colors[i * 3] = mixedColor.r;
            colors[i * 3 + 1] = mixedColor.g;
            colors[i * 3 + 2] = mixedColor.b;

            sizes[i] = Math.random() * 2 + 0.5;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 0.03,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Lines between close particles
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xFFC300,
            transparent: true,
            opacity: 0.08
        });

        camera.position.z = 3;

        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

        let frameCount = 0;
        function animate() {
            requestAnimationFrame(animate);
            frameCount++;

            // Render every 2nd frame on mobile for performance
            if (window.innerWidth < 768 && frameCount % 2 !== 0) return;

            targetX += (mouseX - targetX) * 0.02;
            targetY += (mouseY - targetY) * 0.02;

            particles.rotation.x += 0.0003;
            particles.rotation.y += 0.0005;
            particles.rotation.x += targetY * 0.0005;
            particles.rotation.y += targetX * 0.0005;

            renderer.render(scene, camera);
        }

        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // ===== NAVBAR SCROLL =====
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ===== MOBILE MENU =====
    function initMobileMenu() {
        const toggle = document.getElementById('mobileToggle');
        const menu = document.getElementById('mobileMenu');
        if (!toggle || !menu) return;

        toggle.addEventListener('click', () => {
            menu.classList.toggle('open');
            const spans = toggle.querySelectorAll('span');
            if (menu.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                const spans = toggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            });
        });
    }

    // ===== SCROLL REVEAL =====
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal-up');
        if (!reveals.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    // ===== CAROUSEL 3D =====
    function initCarousel() {
        const carousel = document.getElementById('carousel3d');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        if (!carousel || !prevBtn || !nextBtn) return;

        const items = carousel.querySelectorAll('.carousel-item');
        let currentIndex = 0;

        function updateActive() {
            items.forEach((item, i) => {
                item.classList.toggle('active', i === currentIndex);
            });
        }

        function scrollToIndex(index) {
            if (index < 0) index = items.length - 1;
            if (index >= items.length) index = 0;
            currentIndex = index;
            const item = items[index];
            const scrollLeft = item.offsetLeft - carousel.offsetWidth / 2 + item.offsetWidth / 2;
            carousel.scrollTo({ left: scrollLeft, behavior: 'smooth' });
            updateActive();
        }

        prevBtn.addEventListener('click', () => scrollToIndex(currentIndex - 1));
        nextBtn.addEventListener('click', () => scrollToIndex(currentIndex + 1));

        // Auto-scroll
        let autoScroll = setInterval(() => scrollToIndex(currentIndex + 1), 5000);
        carousel.addEventListener('mouseenter', () => clearInterval(autoScroll));
        carousel.addEventListener('mouseleave', () => {
            autoScroll = setInterval(() => scrollToIndex(currentIndex + 1), 5000);
        });

        // Touch/drag support
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => isDown = false);
        carousel.addEventListener('mouseup', () => isDown = false);
        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });

        // Update active on scroll
        carousel.addEventListener('scroll', () => {
            let closest = 0;
            let minDiff = Infinity;
            items.forEach((item, i) => {
                const diff = Math.abs(item.offsetLeft - carousel.scrollLeft - carousel.offsetWidth / 2 + item.offsetWidth / 2);
                if (diff < minDiff) {
                    minDiff = diff;
                    closest = i;
                }
            });
            currentIndex = closest;
            updateActive();
        }, { passive: true });

        updateActive();
    }

    // ===== UPLOAD DRAG & DROP =====
    function initUpload() {
        const zone = document.getElementById('uploadZone');
        const input = document.getElementById('fileInput');
        const preview = document.getElementById('uploadPreview');
        if (!zone || !input || !preview) return;

        zone.addEventListener('click', () => input.click());

        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('dragover');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('dragover');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('dragover');
            handleFiles(e.dataTransfer.files);
        });

        input.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });

        function handleFiles(files) {
            Array.from(files).forEach(file => {
                if (!file.type.startsWith('video/')) return;
                const div = document.createElement('div');
                div.className = 'upload-file';
                div.innerHTML = `
                    <span class="file-dot"></span>
                    <span>${file.name}</span>
                `;
                preview.appendChild(div);

                // Auto remove after 5s for demo
                setTimeout(() => {
                    div.style.opacity = '0';
                    div.style.transform = 'scale(0.9)';
                    setTimeout(() => div.remove(), 300);
                }, 5000);
            });
        }
    }

    // ===== SMOOTH SCROLL =====
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });
    }

    // ===== INIT =====
    document.addEventListener('DOMContentLoaded', () => {
        initHeroParticles();
        initNavbar();
        initMobileMenu();
        initScrollReveal();
        initCarousel();
        initUpload();
        initSmoothScroll();
    });
})();
