document.addEventListener('DOMContentLoaded', function() {
    // Content from animations.js
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Flip); // Register FlipPlugin

    // Existing animations
    gsap.from('#hero h1', { duration: 1, y: -50, opacity: 0, ease: 'power3.out' });
    gsap.from('#hero p', { duration: 1, y: -30, opacity: 0, ease: 'power3.out', delay: 0.5 });
    gsap.from('.cta-button', { duration: 1, y: -20, opacity: 0, ease: 'power3.out', delay: 1 });

    // Typewriter effect for #hero h1
    const heroH1 = document.querySelector('#hero h1');
    if (heroH1) {
        const originalText = heroH1.textContent; // Store original text
        heroH1.textContent = ''; // Clear text content

        gsap.to(heroH1, {
            width: '100%', // Animate to full width
            duration: 2, // Animation duration
            ease: 'power1.inOut',
            delay: 0.5, // Start after a short delay
            onUpdate: function() {
                const progress = this.progress();
                const charsToShow = Math.round(originalText.length * progress);
                heroH1.textContent = originalText.substring(0, charsToShow);
            },
            onComplete: () => {
                heroH1.textContent = originalText; // Ensure full text is visible
                heroH1.style.width = 'auto'; // Reset width to auto after animation
            }
        });
    }

    // Animate sections on scroll
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Initialize ScrollSmoother
    ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1,
        effects: true,
    });

    // Scroll Progress Indicator
    gsap.to('#scroll-progress', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
        }
    });

    // Content from 3d-background.js
    // Three.js scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg-canvas'), alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 5000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0x00a896,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = -0.1 * elapsedTime;

        if (mouseX > 0) {
            particlesMesh.rotation.x = -mouseY * (elapsedTime * 0.00008);
            particlesMesh.rotation.y = -mouseX * (elapsedTime * 0.00008);
        }

        renderer.render(scene, camera);
        window.requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
    });
});