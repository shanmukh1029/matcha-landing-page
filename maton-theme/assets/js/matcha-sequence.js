/**
 * MatchaSequence — Scroll-Driven Image Sequence Renderer
 * 
 * Renders a matcha whisking ceremony as a scroll-triggered canvas animation.
 * Designed for ceremonial, slow, premium scroll feel.
 * 
 * Architecture:
 * - Full image preloading with loading progress UI
 * - Scroll → frame index mapping via hero-scroll-wrapper height
 * - HTML5 Canvas rendering (no <img> swapping)
 * - Lerp-based damping for heavy, ritualistic scroll feel
 * - Device pixel ratio awareness
 * - requestAnimationFrame performance guards
 * - Graceful degradation for reduced motion preference
 */

(function () {
    'use strict';

    // ─── Configuration ───────────────────────────────────
    const CONFIG = {
        // Use localized theme URL if available, else relative fallback
        imageDir: (typeof matonData !== 'undefined' && matonData.themeUrl)
            ? `${matonData.themeUrl}/assets/images/frames/matchafinal`
            : 'assets/images/frames/matchafinal',
        filePrefix: 'ezgif-frame-',
        fileExtension: '.jpg',
        totalFrames: 40,
        paddingDigits: 3,

        // Scroll feel — lower dampingFactor = heavier, more deliberate
        dampingFactor: 0.08,

        // Canvas
        maxPixelRatio: 2,

        // Frame settling threshold
        settleThreshold: 0.4,
    };

    // ─── State ───────────────────────────────────────────
    let frames = [];
    let isLoaded = false;
    let loadedCount = 0;
    let currentFrame = 0;
    let targetFrame = 0;
    let canvas = null;
    let ctx = null;
    let heroSection = null;
    let heroWrapper = null;
    let sequenceContainer = null;
    let scrollHint = null;
    let rafId = null;
    let isAnimating = false;
    let lastDrawnFrame = -1;
    let dpr = 1;
    let canvasDisplaySize = 0;

    // ─── Initialization ──────────────────────────────────

    function init() {
        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            console.log('[MatchaSequence] Reduced motion detected, using static image');
            return;
        }

        heroSection = document.getElementById('hero');
        heroWrapper = document.getElementById('hero-scroll-wrapper');
        scrollHint = document.getElementById('scroll-hint');

        if (!heroSection || !heroWrapper) {
            // Silence error on pages without hero (e.g. inner pages)
            return;
        }

        setupDOM();
        preloadImages();
    }

    // ─── DOM Setup ───────────────────────────────────────

    function setupDOM() {
        // Look for existing full-screen elements (New Structure)
        sequenceContainer = document.getElementById('matcha-sequence-fs');
        canvas = document.getElementById('matcha-canvas-fs');

        if (sequenceContainer && canvas) {
            // Elements exist (static HTML structure), just init context
            ctx = canvas.getContext('2d', { alpha: false }); // No alpha needed for full screen
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            updateCanvasSize();
            return;
        }

        // Fallback for previous structure (if any) or error logging
        console.warn('[MatchaSequence] Full-screen DOM elements not found.');
    }

    function updateCanvasSize() {
        if (!canvas) return;

        // Force full screen dimensions
        const width = window.innerWidth;
        const height = window.innerHeight;

        dpr = Math.min(window.devicePixelRatio || 1, CONFIG.maxPixelRatio);

        canvas.width = width * dpr;
        canvas.height = height * dpr;
    }

    // ─── Image Preloading ────────────────────────────────

    function preloadImages() {
        const loadPromises = [];
        const progressBar = document.getElementById('matcha-progress-bar');
        const percentEl = document.getElementById('matcha-loading-percent');

        for (let i = 0; i < CONFIG.totalFrames; i++) {
            const img = new Image();
            const frameNum = String(i + 1).padStart(CONFIG.paddingDigits, '0');
            img.src = `${CONFIG.imageDir}/${CONFIG.filePrefix}${frameNum}${CONFIG.fileExtension}`;

            const promise = new Promise((resolve) => {
                img.onload = () => {
                    loadedCount++;
                    const pct = Math.round((loadedCount / CONFIG.totalFrames) * 100);

                    if (progressBar) {
                        progressBar.style.width = pct + '%';
                    }
                    if (percentEl) {
                        percentEl.textContent = pct + '%';
                    }

                    resolve(img);
                };
                img.onerror = () => {
                    console.warn(`[MatchaSequence] Failed to load frame ${i} from ${img.src}`);
                    resolve(null);
                };
            });

            loadPromises.push(promise);
        }

        Promise.all(loadPromises).then((loadedImages) => {
            // Store loaded frames
            frames = loadedImages.filter(img => img !== null);

            // Hide loading overlay with smooth transition (Always run this, even if fallback)
            const overlay = document.getElementById('matcha-loading');
            if (overlay) {
                overlay.classList.add('matcha-seq__loading--hidden');
                setTimeout(() => overlay.remove(), 600);
            }

            if (frames.length === 0) {
                console.error('[MatchaSequence] No frames loaded');
                // Show static image as fallback
                const existingImage = heroSection.querySelector('.hero__image');
                if (existingImage) existingImage.style.display = '';
                return;
            }

            CONFIG.totalFrames = frames.length;
            isLoaded = true;

            // Update canvas size now that it's in the DOM
            updateCanvasSize();
            if (ctx) {
                ctx = canvas.getContext('2d', { alpha: true });
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
            }

            // Draw the initial frame
            drawFrame(0);

            // Bind scroll events and start render loop
            bindEvents();

            console.log(`[MatchaSequence] ${frames.length} frames loaded and ready`);
        });
    }

    // ─── Event Binding ───────────────────────────────────

    function bindEvents() {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });

        // Listen to Lenis scroll events if available
        if (window.lenis) {
            window.lenis.on('scroll', onScroll);
        }

        // Initial calculation
        onScroll();
        startRenderLoop();
    }

    function onScroll() {
        if (!isLoaded || !heroWrapper) return;

        let scrollY = window.scrollY || window.pageYOffset;

        // Use Lenis scroll if available for better sync
        if (window.lenis && window.lenis.animatedScroll) {
            scrollY = window.lenis.animatedScroll;
        }

        // The hero wrapper contains the sticky hero.
        // Scroll progress = how far through the wrapper we've scrolled
        // beyond the first viewport height (the hero itself).
        const wrapperTop = heroWrapper.offsetTop;
        const wrapperHeight = heroWrapper.offsetHeight;
        const heroHeight = heroSection.offsetHeight;

        // Animation scroll range = wrapper height minus the hero viewport
        // This is the "extra" scroll space for the animation
        const animScrollRange = wrapperHeight - heroHeight;

        if (animScrollRange <= 0) return;

        // How far past the hero's initial position
        const scrollPast = scrollY - wrapperTop;

        // Raw progress: 0 at top of hero, 1 when wrapper scroll is exhausted
        let rawProgress = scrollPast / animScrollRange;

        // Clamp to [0, 1]
        rawProgress = Math.max(0, Math.min(1, rawProgress));

        // Map to frame index
        targetFrame = Math.round(rawProgress * (CONFIG.totalFrames - 1));
        targetFrame = Math.max(0, Math.min(CONFIG.totalFrames - 1, targetFrame));

        // Hide scroll hint after user scrolls a bit
        if (scrollHint) {
            if (rawProgress > 0.05) {
                scrollHint.classList.add('hidden');
            } else {
                scrollHint.classList.remove('hidden');
            }
        }
    }

    function onResize() {
        updateCanvasSize();
        if (ctx) {
            ctx = canvas.getContext('2d', { alpha: true });
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
        }
        // Force redraw
        lastDrawnFrame = -1;
        drawFrame(Math.round(currentFrame));
    }

    // ─── Render Loop (rAF) ──────────────────────────────

    function startRenderLoop() {
        if (isAnimating) return;
        isAnimating = true;
        renderLoop();
    }

    function renderLoop() {
        if (!isLoaded) {
            rafId = requestAnimationFrame(renderLoop);
            return;
        }

        // Lerp current frame toward target — low damping = heavy, deliberate
        const diff = targetFrame - currentFrame;

        if (Math.abs(diff) > CONFIG.settleThreshold) {
            // Apply damping for ceremonial, weighty feel
            currentFrame += diff * CONFIG.dampingFactor;

            const frameIndex = Math.round(currentFrame);
            const clampedIndex = Math.max(0, Math.min(CONFIG.totalFrames - 1, frameIndex));
            drawFrame(clampedIndex);
        } else if (Math.abs(diff) > 0.01) {
            // Snap to target when very close
            currentFrame = targetFrame;
            drawFrame(Math.max(0, Math.min(CONFIG.totalFrames - 1, targetFrame)));
        }

        rafId = requestAnimationFrame(renderLoop);
    }

    // ─── Canvas Drawing ──────────────────────────────────

    function drawFrame(frameIndex) {
        if (frameIndex === lastDrawnFrame) return;
        if (!frames[frameIndex] || !ctx || !canvas) return;

        const img = frames[frameIndex];
        const w = canvas.width;
        const h = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, w, h);

        // Draw frame — cover the canvas maintaining aspect ratio
        const imgW = img.naturalWidth || img.width;
        const imgH = img.naturalHeight || img.height;
        const scale = Math.max(w / imgW, h / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const drawX = (w - drawW) / 2;
        const drawY = (h - drawH) / 2;

        ctx.drawImage(img, drawX, drawY, drawW, drawH);

        lastDrawnFrame = frameIndex;
    }

    // ─── Cleanup ─────────────────────────────────────────

    function destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        isAnimating = false;
        frames = [];
    }

    // ─── Bootstrap ───────────────────────────────────────

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // Small delay to ensure all DOM is ready
        requestAnimationFrame(init);
    }

    // Expose for debugging
    window.MatchaSequence = {
        init,
        destroy,
        getState: () => ({
            isLoaded,
            loadedCount,
            currentFrame: Math.round(currentFrame),
            targetFrame,
            totalFrames: CONFIG.totalFrames,
        }),
    };

})();
