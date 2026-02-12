/**
 * MATON 3D Product Viewer
 * Renders an interactive 3D tin using Three.js
 * 
 * Optimized for performance:
 * - Uses IntersectionObserver to pause rendering when off-screen
 * - Listen for "maton-content-loaded" for Barba compatibility
 */

(function () {
    // Store global reference to animation frame to cancel it on page leave
    let animationFrameId = null;
    let renderer = null;
    let observer = null;
    let isVisible = false;

    const initMatcha3D = () => {
        const container = document.getElementById('matcha-3d-canvas-container');

        // If container doesn't exist (e.g., on a page without the 3D section), do nothing.
        if (!container) return;

        // --- SCENE SETUP ---
        const scene = new THREE.Scene();

        // --- CAMERA ---
        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
        camera.position.z = 5;
        camera.position.y = 0.5;

        // --- RENDERER ---
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Hide loading text now that canvas is ready
        const loadingEl = container.querySelector('.product-3d__loading');
        if (loadingEl) loadingEl.style.display = 'none';

        // --- GEOMETRY (The Tin) ---
        const geometry = new THREE.CylinderGeometry(1, 1, 2.2, 50); // Reduced segments slightly for perf

        // Material - Premium Metallic Green
        const material = new THREE.MeshStandardMaterial({
            color: 0x1A3D28, // Dark green base
            metalness: 0.3,
            roughness: 0.4,
            emissive: 0x000000
        });

        // Create Mesh
        const tin = new THREE.Mesh(geometry, material);
        scene.add(tin);

        // Lid (Top cylinder)
        const lidGeo = new THREE.CylinderGeometry(1.02, 1.02, 0.5, 50);
        const lidMat = new THREE.MeshStandardMaterial({
            color: 0x0F2A1C, // Darker
            metalness: 0.4,
            roughness: 0.3
        });
        const lid = new THREE.Mesh(lidGeo, lidMat);
        lid.position.y = 1.1; // Place on top
        tin.add(lid); // Group with tin

        // --- LIGHTING ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1);
        dirLight.position.set(5, 5, 5);
        scene.add(dirLight);

        const rimLight = new THREE.SpotLight(0xB9FF3D, 2); // Lime rim light
        rimLight.position.set(-5, 5, -5);
        rimLight.lookAt(tin.position);
        scene.add(rimLight);

        // --- ANIMATION LOOP ---
        let targetRotation = 0;

        function animate() {
            // Only request frame if visible to save battery/CPU
            if (isVisible) {
                animationFrameId = requestAnimationFrame(animate);

                // Smooth interpolation to target
                tin.rotation.y += (targetRotation - tin.rotation.y) * 0.05;

                // Idle tilt
                tin.rotation.x = Math.sin(Date.now() * 0.001) * 0.05 + 0.1;

                if (renderer) renderer.render(scene, camera);
            }
        }

        // --- VISIBILITY OBSERVER ---
        // Pause rendering when not in view
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        isVisible = true;
                        // Restart loop if stopped
                        if (!animationFrameId) animate();
                    } else {
                        isVisible = false;
                        if (animationFrameId) {
                            cancelAnimationFrame(animationFrameId);
                            animationFrameId = null;
                        }
                    }
                });
            }, { threshold: 0.1 });

            observer.observe(container);
        } else {
            // Fallback for old browsers
            isVisible = true;
            animate();
        }

        // --- CONTROLS ---
        const rotateLeftBtn = document.getElementById('rotate-left');
        const rotateRightBtn = document.getElementById('rotate-right');

        if (rotateLeftBtn) {
            rotateLeftBtn.addEventListener('click', () => {
                targetRotation -= Math.PI / 2;
            });
        }

        if (rotateRightBtn) {
            rotateRightBtn.addEventListener('click', () => {
                targetRotation += Math.PI / 2;
            });
        }

        // Connect to ScrollTrigger for auto-rotation on scroll
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.to(tin.rotation, {
                y: Math.PI * 2, // Rotate 360
                ease: "none",
                scrollTrigger: {
                    trigger: "#product-3d",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        }

        // --- RESIZE HANDLER ---
        const handleResize = () => {
            if (!container) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        };
        window.addEventListener('resize', handleResize);
    };

    // Run on initial load
    document.addEventListener('DOMContentLoaded', initMatcha3D);

    // Run on Barba transition complete
    window.addEventListener('maton-content-loaded', () => {
        // Stop old animation loop if running
        if (animationFrameId) cancelAnimationFrame(animationFrameId);

        // Disconnect old observer
        if (observer) observer.disconnect();

        // Clean up old renderer strictly?
        // Logic: if new container has new ID, old one is gone.
        // We just re-run init.
        initMatcha3D();
    });

})();
