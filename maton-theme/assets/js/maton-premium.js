/**
 * MATON Premium Experience
 * 
 * Handles:
 * 1. Smooth Scrolling (Lenis)
 * 2. Custom Magnetic Cursor
 * 3. Page Transitions (Barba.js)
 * 4. Scroll Animations (GSAP)
 * 5. Slide-out Cart (New)
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 1. GLOBAL SETUP (Run Once)
    // =========================================================================

    // --- SMOOTH SCROLL (LENIS) ---
    // Initialize global Lenis instance
    let lenis;
    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.2, // Slightly faster for better UX
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });
        window.lenis = lenis; // Expose globally

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // --- CUSTOM CURSOR SETUP ---
    // Create cursor elements once
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    const cursorInner = document.createElement('div');
    cursorInner.classList.add('custom-cursor-inner');
    cursor.appendChild(cursorInner);
    document.body.appendChild(cursor);

    // Track mouse movement
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor loop
    function animateCursor() {
        const lerp = (start, end, factor) => start + (end - start) * factor;
        cursorX = lerp(cursorX, mouseX, 0.15);
        cursorY = lerp(cursorY, mouseY, 0.15);

        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();


    // =========================================================================
    // 2. PAGE INITIALIZATION (Run on Load & After Transition)
    // =========================================================================
    function initPageScripts() {

        // --- 1. SCROLL MANAGEMENT ---
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        }

        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }

        // --- 2. CURSOR INTERACTIONS ---
        // Re-bind hover listeners to new elements
        const interactiveElements = document.querySelectorAll('a, button, .interactive');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
                const label = el.getAttribute('data-cursor-text');
                if (label) {
                    cursor.classList.add('has-label');
                    cursor.setAttribute('data-label', label);
                }
            });

            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
                cursor.classList.remove('has-label');
                cursor.removeAttribute('data-label');
            });
        });

        // --- 3. HORIZONTAL SCROLL (JOURNEY SECTION) ---
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            const journeySection = document.querySelector('.journey-section');
            const journeyTrack = document.querySelector('.journey__track');

            if (journeySection && journeyTrack) {
                const getScrollAmount = () => {
                    let trackWidth = journeyTrack.scrollWidth;
                    return -(trackWidth - window.innerWidth);
                };

                gsap.to(journeyTrack, {
                    x: getScrollAmount,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".journey__sticky-container",
                        start: "top top",
                        end: () => `+=${getScrollAmount() * -1}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    }
                });
            }
        }

        // --- 4. TRIGGER 3D VIEWER RE-INIT ---
        // Dispatch event for maton-3d.js to pick up
        window.dispatchEvent(new Event('maton-content-loaded'));

        // --- 5. CART DRAWER LOGIC ---
        initCartDrawer();
    }

    function initCartDrawer() {
        const cartBtn = document.getElementById('cart-btn');
        const cartDrawer = document.getElementById('cart-drawer');
        const cartClose = document.getElementById('cart-close');
        const cartOverlay = document.getElementById('cart-overlay');
        const productBuyBtns = document.querySelectorAll('.product-featured__btn, .starter__cta-btn');

        if (!cartBtn || !cartDrawer) return;

        const openCart = (e) => {
            e.preventDefault();
            cartDrawer.classList.add('is-visible');
            cartDrawer.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Lock scroll
            if (window.lenis) window.lenis.stop();
        };

        const closeCart = () => {
            cartDrawer.classList.remove('is-visible');
            cartDrawer.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Unlock scroll
            if (window.lenis) window.lenis.start();
        };

        // Open triggers
        cartBtn.addEventListener('click', openCart);
        productBuyBtns.forEach(btn => {
            btn.addEventListener('click', openCart);
        });

        // Close triggers
        if (cartClose) cartClose.addEventListener('click', closeCart);
        if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

        // Esc key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && cartDrawer.classList.contains('is-visible')) {
                closeCart();
            }
        });

        // Mock Qty Buttons
        const qtyBtns = document.querySelectorAll('.qty-btn');
        qtyBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                const isIncrease = this.innerText === '+';
                const qtySpan = this.parentElement.querySelector('.qty-val');
                let val = parseInt(qtySpan.innerText);
                if (isIncrease) val++;
                else if (val > 1) val--;
                qtySpan.innerText = val;
            });
        });

        // Mock Remove Buttons
        const removeBtns = document.querySelectorAll('.cart-item__remove');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                const item = this.closest('.cart-item');
                item.style.opacity = '0';
                setTimeout(() => item.remove(), 300);
            });
        });
    }

    // =========================================================================
    // 3. BARBA.JS CONFIG
    // =========================================================================
    if (typeof barba !== 'undefined') {
        barba.init({
            transitions: [{
                name: 'fade',
                leave(data) {
                    return gsap.to(data.current.container, {
                        opacity: 0,
                        duration: 0.5
                    });
                },
                enter(data) {
                    return gsap.from(data.next.container, {
                        opacity: 0,
                        duration: 0.5
                    });
                },
                after(data) {
                    initPageScripts();
                }
            }]
        });
    }

    // Run initialization once on first load
    initPageScripts();

});
