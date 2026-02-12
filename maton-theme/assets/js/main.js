/**
 * MATON Theme — Main JavaScript
 * Handles global interactions, animations, and navigation.
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {

        // ──────────────────────────────────────────
        // 1. Header Scroll Effect
        // ──────────────────────────────────────────
        const header = document.getElementById('header');
        if (header) {
            let lastScroll = 0;
            window.addEventListener('scroll', () => {
                const currentScroll = window.scrollY;
                if (currentScroll > 60) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                lastScroll = currentScroll;
            }, { passive: true });
        }

        // ──────────────────────────────────────────
        // 2. Mobile Navigation
        // ──────────────────────────────────────────
        const menuToggle = document.getElementById('menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');
        const mobileNavClose = document.getElementById('mobile-nav-close');

        if (menuToggle && mobileNav) {
            menuToggle.addEventListener('click', () => {
                mobileNav.classList.add('open');
                document.body.style.overflow = 'hidden';
            });

            if (mobileNavClose) {
                mobileNavClose.addEventListener('click', () => {
                    mobileNav.classList.remove('open');
                    document.body.style.overflow = '';
                });
            }

            mobileNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileNav.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });
        }

        // ──────────────────────────────────────────
        // 3. Scroll Reveal Animations
        // ──────────────────────────────────────────
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

        if (revealElements.length > 0 && 'IntersectionObserver' in window) {
            const observerOptions = {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            };

            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            revealElements.forEach(el => revealObserver.observe(el));
        } else {
            // Fallback for no IO support: just show them
            revealElements.forEach(el => el.classList.add('visible'));
        }

        // ──────────────────────────────────────────
        // 4. Smooth Anchor Scrolling
        // ──────────────────────────────────────────
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#' || href.length < 2) return;

                // Only prevent default if target exists on this page
                try {
                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                } catch (err) {
                    // Ignore invalid selectors
                }
            });
        });

        // ──────────────────────────────────────────
        // 5. Active Nav Link Highlighting
        // ──────────────────────────────────────────
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.header__nav a');

        if (sections.length > 0 && navLinks.length > 0) {
            window.addEventListener('scroll', () => {
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 120;
                    if (window.scrollY >= sectionTop) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href');
                    // Handle full URLs ending in #hash or just #hash
                    if (href && (href === '#' + current || href.endsWith('#' + current))) {
                        link.classList.add('active');
                    }
                });
            }, { passive: true });
        }

        // ──────────────────────────────────────────
        // 6. Parallax Hero Effect (Subtle)
        // ──────────────────────────────────────────
        const heroImage = document.querySelector('.hero__image');
        if (heroImage && window.matchMedia('(pointer: fine)').matches) {
            document.addEventListener('mousemove', (e) => {
                const xPercent = (e.clientX / window.innerWidth - 0.5) * 2;
                const yPercent = (e.clientY / window.innerHeight - 0.5) * 2;
                heroImage.style.transform = `translate(${xPercent * 8}px, ${yPercent * 6}px)`;
            });
        }

        // ──────────────────────────────────────────
        // 7. Counter Animation for Price
        // ──────────────────────────────────────────
        const priceEl = document.querySelector('.starter__price');
        if (priceEl && 'IntersectionObserver' in window) {
            const priceObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const innerSpan = priceEl.querySelector('span');
                        const spanHTML = innerSpan ? innerSpan.outerHTML : '';

                        // Simple counter animation function
                        let current = 0;
                        const target = 25;
                        const duration = 1200;
                        const step = target / (duration / 16);

                        function updateCounter() {
                            current += step;
                            if (current >= target) {
                                priceEl.innerHTML = '$' + target + spanHTML;
                                return;
                            }
                            priceEl.innerHTML = '$' + Math.floor(current) + spanHTML; // Keep span during animation to avoid layout shift? Actually better to re-add at end or keep separate.
                            // For simplicity, just text updating:
                            priceEl.firstChild.textContent = '$' + Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        }

                        // Start simple text animation
                        updateCounter();

                        // Ensure final state is clean
                        setTimeout(() => {
                            priceEl.innerHTML = '$25' + spanHTML;
                        }, duration + 50);

                        priceObserver.unobserve(priceEl);
                    }
                });
            }, { threshold: 0.5 });
            priceObserver.observe(priceEl);
        }

        // ──────────────────────────────────────────
        // 8. Initial Page Fade-In
        // ──────────────────────────────────────────
        window.addEventListener('load', () => {
            document.body.classList.add('loaded'); // CSS handles transition
            // Trigger hero animations explicitly on load
            document.querySelectorAll('.hero .reveal, .hero .reveal-left, .hero .reveal-right, .hero .reveal-scale').forEach(el => {
                el.classList.add('visible');
            });
        });

    });
})();
