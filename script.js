import { LightRays } from './light-rays.js';
import { ScrollExpand } from './scroll-expand.js';
import { PixelateHover } from './pixelate-hover.js';
import { CountUp } from './count-up.js';
import { Lanyard } from './lanyard.js';
import { initThemeToggle } from './theme-toggle.js';
import { initBorderGlow } from './border-glow.js';
import { initScrollReveal } from './scroll-reveal.js';
import { initLocationMap } from './location-map.js';
import { initWarpText } from './warp-text.js';

// Ensure page always starts at top / header upon refresh or navigation
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

window.addEventListener('pageshow', () => {
    if (window.location.hash) {
        history.replaceState(null, null, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.hash) {
        history.replaceState(null, null, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    initThemeToggle();
    initBorderGlow();
    const locationSection = document.getElementById('location');
    if (locationSection) {
        const mapObserver = new IntersectionObserver((entries, observer) => {
            if (entries[0].isIntersecting) {
                initLocationMap();
                observer.disconnect();
            }
        }, { rootMargin: '400px 0px' });
        mapObserver.observe(locationSection);
    } else {
        initLocationMap();
    }

    initWarpText('#thankyou-warp-text', {
        scrollSpeed: 0.085,
        speed: 0.85
    });
    const scrollReveal = initScrollReveal();

    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    // Scroll: shrink header into floating pill
    let isTicking = false;
    const onScroll = () => {
        if (!isTicking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
                if (scrollY > 30) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                isTicking = false;
            });
            isTicking = true;
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll(); // run once on load

    // Handle mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Toggle icon between hamburger and close
        const svg = mobileToggle.querySelector('svg');
        if (navLinks.classList.contains('active')) {
            svg.innerHTML = `
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            `;
        } else {
            svg.innerHTML = `
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            `;
        }
    });

    // Close mobile menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const svg = mobileToggle.querySelector('svg');
            svg.innerHTML = `
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            `;
        });
    });

    // Products dropdown: Toggle on Click + Close on outside click / Escape
    document.querySelectorAll('.nav-item--dropdown').forEach(item => {
        const trigger = item.querySelector('.nav-dropdown-trigger');
        if (trigger) {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const isOpen = item.classList.toggle('open');
                item.classList.toggle('is-open', isOpen);
                trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item--dropdown')) {
            document.querySelectorAll('.nav-item--dropdown').forEach(item => {
                item.classList.remove('open', 'is-open');
                const trigger = item.querySelector('.nav-dropdown-trigger');
                if (trigger) trigger.setAttribute('aria-expanded', 'false');
            });
        }
    });

    // Close dropdowns on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.nav-item--dropdown').forEach(item => {
                if (item.classList.contains('open') || item.classList.contains('is-open')) {
                    item.classList.remove('open', 'is-open');
                    const trigger = item.querySelector('.nav-dropdown-trigger');
                    if (trigger) {
                        trigger.setAttribute('aria-expanded', 'false');
                        trigger.focus();
                    }
                }
            });
        }
    });



    // Initialize Hero LightRays Background
    const raysContainer = document.getElementById('hero-light-rays');
    if (raysContainer) {
        new LightRays(raysContainer, {
            raysColor: '#00ffff',
            raysSpeed: 1.5,
            lightSpread: 0.8,
            rayLength: 1.2,
            followMouse: true,
            mouseInfluence: 0.1,
            noiseAmount: 0.1,
            distortion: 0.05
        });
    }

    // Initialize ScrollExpand Hero
    const scrollExpandContainer = document.getElementById('scroll-expand-hero');
    if (scrollExpandContainer) {
        const isMobile = window.innerWidth <= 768;
        const se = new ScrollExpand(scrollExpandContainer, {
            src: 'hero.jpg',
            alt: 'Premium Shaadi Card by Mayank Computer',
            title: 'Mayank Computer',
            scrollHint: 'Scroll to explore',
            startWidth: isMobile ? 74 : 48,
            startHeight: isMobile ? 54 : 62,
            startRadius: isMobile ? 18 : 20,
            endRadius: 0,
            mediaZoom: 1.3,
            scrollDistance: isMobile ? 0.9 : 1.2,
            holdDistance: 0.35,
            smoothing: 0.1,
            overlayScrim: 0.5,
            useWindowScroll: true,
            overlayHTML: `
                <p style="font-size: clamp(14px, 2vw, 18px); color: rgba(255,255,255,0.85); max-width: 540px; line-height: 1.5; text-shadow: 0 1px 12px rgba(0,0,0,0.5); margin: 0 auto;">
                    Cards, posters, banners and more &mdash; all under one roof.
                </p>
            `
        });

        // Issue 3 fix: promote the scroll-expand title <div> to a semantic <h1>
        // so the page has exactly one primary heading for a11y & SEO.
        if (se.titleEl) {
            const h1 = document.createElement('h1');
            h1.className = se.titleEl.className;
            h1.textContent = se.titleEl.textContent;
            // Copy all inline styles applied by the animation engine
            h1.style.cssText = se.titleEl.style.cssText;
            se.titleEl.replaceWith(h1);
            se.titleEl = h1; // keep internal ref intact for animation ticks
        }
    }


    // Section 01 (Intro), Section 02 (Services), Our Work & Collection — Lenis + GSAP ScrollTrigger
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenisInstance = null;
    let gsapCtx = null;

    if (!prefersReducedMotion && typeof window.Lenis === 'function') {
        lenisInstance = new window.Lenis({
            lerp: 0.085,
            smoothWheel: true,
            syncTouch: false,
            wheelMultiplier: 0.95
        });

        // Smooth anchor navigation via Lenis
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#' || anchor.hasAttribute('data-work-tab') || anchor.hasAttribute('data-product-tab')) return;
            anchor.addEventListener('click', (e) => {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    lenisInstance.scrollTo(target, { offset: -64, duration: 1.1 });
                }
            });
        });
    }

    if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);

        if (lenisInstance) {
            lenisInstance.on('scroll', window.ScrollTrigger.update);
            const tick = (time) => lenisInstance.raf(time * 1000);
            window.gsap.ticker.add(tick);
            window.gsap.ticker.lagSmoothing(0);
        }

        gsapCtx = window.gsap.context(() => {
            // Softfocus-style navbar entrance
            const navContainer = document.querySelector('.navbar-container');
            if (navContainer) {
                window.gsap.from(navContainer, {
                    y: -14,
                    opacity: 0,
                    duration: 0.75,
                    ease: 'power3.out',
                    clearProps: 'all'
                });
            }

            // Subtle motion-only ScrollTrigger reveals (never lock elements at opacity: 0)
            const animateSection = (selector, triggerSelector) => {
                const els = document.querySelectorAll(selector);
                if (!els.length) return;
                window.gsap.from(els, {
                    y: 20,
                    duration: 0.75,
                    stagger: 0.07,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: triggerSelector,
                        start: 'top 95%',
                        once: true
                    }
                });
            };

            animateSection('.intro-line, .intro-subtext, .intro-actions', '#intro');
            animateSection('.studio-info, .studio-carousel-frame', '#studio-services');
            animateSection('.wc-header', '#wedding-collection');
            animateSection('.work-hero-title, .work-hero-aside, .work-card', '#work');

            // Wedding Cards Collection: Paired GSAP ScrollTrigger Staggered Grid Reveal (2 cards per batch)
            const wcCards = Array.from(document.querySelectorAll('.wc-grid .wc-card'));
            if (wcCards.length > 0) {
                const isDesktop = window.innerWidth > 768;
                for (let i = 0; i < wcCards.length; i += 2) {
                    const pair = wcCards.slice(i, i + 2);
                    window.gsap.fromTo(
                        pair,
                        {
                            opacity: 0,
                            y: 50,
                            filter: isDesktop ? 'blur(5px)' : 'blur(0px)'
                        },
                        {
                            opacity: 1,
                            y: 0,
                            filter: 'blur(0px)',
                            duration: 0.85,
                            stagger: 0.14,
                            ease: 'power3.out',
                            clearProps: 'filter',
                            scrollTrigger: {
                                trigger: pair[0],
                                start: 'top 88%',
                                end: 'bottom 20%',
                                toggleActions: 'play none none reverse'
                            }
                        }
                    );
                }
            }

            // Sticky Stacking Section Transition: #wedding-collection recedes behind #work as #work rises over it (zero pin jump)
            const wcSection = document.getElementById('wedding-collection');
            const workSection = document.getElementById('work');
            if (wcSection && workSection) {
                const wcInner = wcSection.querySelector('.wc-container');
                if (wcInner) {
                    const isDesktop = window.innerWidth > 768;
                    window.gsap.to(wcInner, {
                        y: () => window.innerHeight,
                        scale: 0.96,
                        opacity: 0.7,
                        filter: isDesktop ? 'blur(2px)' : 'blur(0px)',
                        ease: 'none',
                        scrollTrigger: {
                            trigger: workSection,
                            start: 'top bottom',
                            end: 'top top',
                            scrub: true,
                            invalidateOnRefresh: true
                        }
                    });
                }
            }
        });

        // Refresh ScrollTrigger once all images/fonts settle
        window.addEventListener('load', () => window.ScrollTrigger.refresh(), { once: true });
    } else if (lenisInstance) {
        const raf = (time) => {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
    }

    window.addEventListener('pagehide', () => {
        if (gsapCtx) gsapCtx.revert();
        if (lenisInstance) lenisInstance.destroy();
    });

    // Top-of-viewport progressive scroll blur & adaptive navbar contrast
    const topBlurEl = document.querySelector('.viewport-top-blur');
    const navbarEl = document.getElementById('navbar');
    const updateNavbarSurface = () => {
        const y = window.scrollY;
        const onLight = document.documentElement.getAttribute('data-theme') === 'light';
        if (topBlurEl) {
            topBlurEl.classList.toggle('is-active', y > 24);
            topBlurEl.classList.toggle('is-on-light', onLight);
        }
        if (navbarEl) {
            navbarEl.classList.toggle('navbar--on-light', onLight);
        }
    };

    window.addEventListener('scroll', updateNavbarSurface, { passive: true });
    window.addEventListener('resize', updateNavbarSurface, { passive: true });
    const themeObserver = new MutationObserver(updateNavbarSurface);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    updateNavbarSurface();

    const studioFrame = document.getElementById('studio-carousel-frame');
    const studioViewport = document.getElementById('studio-carousel-viewport');
    const studioPrevBtn = document.getElementById('studio-prev-btn');
    const studioNextBtn = document.getElementById('studio-next-btn');
    const studioDragCursor = document.getElementById('studio-drag-cursor');

    if (studioViewport && studioPrevBtn && studioNextBtn) {
        const studioCards = Array.from(studioViewport.querySelectorAll('.studio-service-card'));
        let didDrag = false;

        const getStepSize = () => {
            const card = studioCards[0];
            if (!card) return 340;
            const track = studioViewport.querySelector('.studio-carousel-track');
            const gap = track ? parseFloat(getComputedStyle(track).gap) || 20 : 20;
            return card.getBoundingClientRect().width + gap;
        };

        const updateNavButtons = () => {
            const maxScroll = studioViewport.scrollWidth - studioViewport.clientWidth;
            const atStart = studioViewport.scrollLeft <= 2;
            const atEnd = studioViewport.scrollLeft >= maxScroll - 2;
            studioPrevBtn.disabled = atStart;
            studioNextBtn.disabled = atEnd;
            if (studioFrame) {
                studioFrame.classList.toggle('has-left-fade', !atStart);
                studioFrame.classList.toggle('at-end', atEnd);
            }
        };

        // Focus-blur interaction: hovering (desktop) or clicking/tapping (mobile & desktop) blurs all other cards
        const setFocusedCard = (targetCard) => {
            if (!targetCard) {
                studioViewport.classList.remove('has-focus');
                studioCards.forEach(c => c.classList.remove('is-focused'));
                return;
            }
            studioViewport.classList.add('has-focus');
            studioCards.forEach(c => c.classList.toggle('is-focused', c === targetCard));
        };

        studioCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (window.matchMedia('(hover: hover)').matches) {
                    setFocusedCard(card);
                }
            });
            card.addEventListener('click', (e) => {
                if (didDrag) return;
                e.stopPropagation();
                const alreadyFocused = card.classList.contains('is-focused') && studioViewport.classList.contains('has-focus');
                if (alreadyFocused && !window.matchMedia('(hover: hover)').matches) {
                    setFocusedCard(null);
                } else {
                    setFocusedCard(card);
                    card.scrollIntoView({
                        behavior: prefersReducedMotion ? 'auto' : 'smooth',
                        inline: 'center',
                        block: 'nearest'
                    });
                }
            });
        });

        studioViewport.addEventListener('mouseleave', () => {
            if (window.matchMedia('(hover: hover)').matches) {
                setFocusedCard(null);
            }
            if (studioDragCursor) studioDragCursor.classList.remove('is-visible');
        });

        // Clear tap-focus when tapping outside
        document.addEventListener('click', (e) => {
            if (!studioViewport.contains(e.target)) {
                setFocusedCard(null);
            }
        });

        // Floating "Drag" cursor pill on desktop
        if (studioDragCursor && !prefersReducedMotion) {
            studioViewport.addEventListener('mousemove', (e) => {
                studioDragCursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0) scale(1)`;
                studioDragCursor.classList.add('is-visible');
            });
        }

        studioPrevBtn.addEventListener('click', () => {
            studioViewport.scrollBy({
                left: -getStepSize(),
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });

        studioNextBtn.addEventListener('click', () => {
            studioViewport.scrollBy({
                left: getStepSize(),
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });

        studioViewport.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                studioNextBtn.click();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                studioPrevBtn.click();
            }
        });

        // Desktop mouse drag-to-scroll
        let isDragging = false;
        let dragStartX = 0;
        let dragScrollLeft = 0;

        studioViewport.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            isDragging = true;
            didDrag = false;
            dragStartX = e.pageX;
            dragScrollLeft = studioViewport.scrollLeft;
            studioViewport.classList.add('is-dragging');
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.pageX - dragStartX;
            if (Math.abs(dx) > 4) didDrag = true;
            studioViewport.scrollLeft = dragScrollLeft - dx;
        });

        const stopDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            studioViewport.classList.remove('is-dragging');
        };

        window.addEventListener('mouseup', stopDrag);
        studioViewport.addEventListener('mouseleave', stopDrag);

        studioViewport.addEventListener('scroll', updateNavButtons, { passive: true });
        window.addEventListener('resize', updateNavButtons, { passive: true });
        updateNavButtons();
    }

    // Initialize PixelateHover — About Section
    const pixelateContainer = document.getElementById('pixelate-container');
    if (pixelateContainer) {
        new PixelateHover(pixelateContainer, {
            src: 'owner.jpg',
            alt: 'Mr. Bhagwat Prasad Chandra - Founder & Master Craftsman at Mayank Computer',
            pixelSize: 14,
            revealRadius: 110,
            smoothing: 0.12,
            ringColor: 'rgba(255, 255, 255, 0.25)'
        });
    }

    // Initialize CountUp — About Stats (spring-physics animation on scroll)
    const statEls = document.querySelectorAll('[data-countup-to]');
    statEls.forEach((el, i) => {
        new CountUp(el, {
            from: 0,
            to: parseFloat(el.dataset.countupTo),
            suffix: el.dataset.countupSuffix || '',
            duration: 2,
            delay: i * 0.15,          // staggered cascade
            separator: ','
        });
    });

    // =========================================
    // Universal 3D Interactive Card Showcase Component
    // =========================================
    const init3DCardScenes = () => {
        const cardScenes = document.querySelectorAll('.card-scene');
        cardScenes.forEach(scene => {
            const card = scene.querySelector('.card-3d');
            const gloss = scene.querySelector('.card-gloss');
            if (!card) return;

            let isFlipped = false;
            let targetX = 0;
            let targetY = 0;
            let currentX = 0;
            let currentY = 0;
            let rafId = null;
            const maxTilt = 16; // maximum rotation in degrees

            const onCardMove = (clientX, clientY) => {
                const rect = scene.getBoundingClientRect();
                if (rect.width === 0 || rect.height === 0) return;
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = (clientX - cx) / (rect.width / 2); // -1 to 1
                const dy = (clientY - cy) / (rect.height / 2); // -1 to 1

                targetX = -dy * maxTilt; // rotateX
                targetY = dx * maxTilt;  // rotateY

                // Update gloss specular reflection layer
                if (gloss) {
                    const mx = ((clientX - rect.left) / rect.width) * 100;
                    const my = ((clientY - rect.top) / rect.height) * 100;
                    gloss.style.setProperty('--mx', `${mx}%`);
                    gloss.style.setProperty('--my', `${my}%`);
                }

                kickAnimation();
            };

            const onCardLeave = () => {
                targetX = 0;
                targetY = 0;
                kickAnimation();
            };

            const tick = () => {
                const smoothFactor = 0.12;
                currentX += (targetX - currentX) * smoothFactor;
                currentY += (targetY - currentY) * smoothFactor;

                if (card) {
                    if (isFlipped) {
                        card.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${(currentY + 180).toFixed(2)}deg)`;
                    } else {
                        card.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
                    }
                }

                const isSettled = Math.abs(targetX - currentX) < 0.02 && Math.abs(targetY - currentY) < 0.02;
                if (isSettled) {
                    rafId = null;
                } else {
                    rafId = requestAnimationFrame(tick);
                }
            };

            const kickAnimation = () => {
                if (!rafId) {
                    rafId = requestAnimationFrame(tick);
                }
            };

            // Desktop Mouse tracking
            scene.addEventListener('mousemove', (e) => onCardMove(e.clientX, e.clientY));
            scene.addEventListener('mouseleave', onCardLeave);

            // Mobile Touch tracking
            scene.addEventListener('touchmove', (e) => {
                if (e.touches.length > 0) {
                    onCardMove(e.touches[0].clientX, e.touches[0].clientY);
                }
            }, { passive: true });
            scene.addEventListener('touchend', onCardLeave);

            // 3D Flip Action (if present in wrapper)
            const wrapper = scene.closest('.card-showcase-wrapper');
            if (wrapper) {
                const flipBtn = wrapper.querySelector('.card-flip-btn');
                if (flipBtn) {
                    flipBtn.addEventListener('click', () => {
                        isFlipped = !isFlipped;
                        const span = flipBtn.querySelector('span');
                        if (span) span.textContent = isFlipped ? 'Flip to Front' : 'Flip Card 3D';
                        kickAnimation();
                    });
                }
            }
        });
    };

    init3DCardScenes();

    // =========================================
    // Product Tabs & Navbar In-Page Routing
    // =========================================
    const tabButtons = document.querySelectorAll('.product-tab-btn');
    const tabPanels = document.querySelectorAll('.product-panel');

    const switchProductTab = (productId) => {
        // Activate Tab Button
        tabButtons.forEach(btn => {
            const isActive = btn.dataset.tab === productId;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        // Activate Tab Panel
        tabPanels.forEach(panel => {
            const isTarget = panel.id === `panel-${productId}`;
            panel.classList.toggle('active', isTarget);
        });

        // Trigger Lanyard resize when ID Cards tab opens
        if (productId === 'school-id-cards' && lanyardInstance) {
            setTimeout(() => lanyardInstance.resize(), 60);
        }

        // Refresh scroll reveals for active panel
        if (scrollReveal) {
            setTimeout(() => scrollReveal.refresh(), 50);
        }
    };

    // =========================================
    // React Bits Lanyard 3D Physics Component
    // =========================================
    const lanyardContainer = document.getElementById('lanyard-container');
    let lanyardInstance = null;

    if (lanyardContainer) {
        const observer = new IntersectionObserver((entries, obs) => {
            if (entries[0].isIntersecting) {
                lanyardInstance = new Lanyard(lanyardContainer, {
                    image: 'id-card.jpg',
                    strapColor: '#0d0d12',
                    gravity: 0.65,
                    damping: 0.965
                });
                obs.disconnect();
            }
        }, { rootMargin: '300px 0px' });
        observer.observe(lanyardContainer);
    }

    // Tab buttons click
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchProductTab(btn.dataset.tab);
        });
    });

    // Navbar Dropdown links click -> navigate to page or switch tab
    const dropdownLinks = document.querySelectorAll('.nav-dropdown a');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            // If it's a dedicated page route (e.g. /products/posters, /products/wedding-cards), allow normal navigation
            if (href && (href.startsWith('/products/') || href.includes('.html'))) {
                navLinks.classList.remove('active');
                return; // Let browser navigate normally
            }

            const product = link.dataset.product;
            if (product) {
                e.preventDefault();
                switchProductTab(product);

                // Close mobile nav & dropdowns
                navLinks.classList.remove('active');
                document.querySelectorAll('.nav-item--dropdown').forEach(item => {
                    item.classList.remove('open', 'is-open');
                    const btn = item.querySelector('.nav-dropdown-trigger');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });

                // Smooth scroll to products section
                const productsSection = document.getElementById('products');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Services Cards click:
    // Only Shadi Card Design and Poster Printing navigate to dedicated pages.
    // All other products remain on-page.
    const serviceCards = document.querySelectorAll('.service-card[data-target-product]');
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const product = card.dataset.targetProduct;
            if (product === 'wedding-cards') {
                window.location.href = '/products/wedding-cards';
            } else if (product === 'poster-printing' || product === 'posters') {
                window.location.href = '/products/posters';
            } else if (product) {
                // For other products, stay on page and switch the showcase tab
                switchProductTab(product);
                const productsSection = document.getElementById('products');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Editorial Collection cards that target an in-page product tab
    const collectionTabCards = document.querySelectorAll('.collection-card[data-product-tab]');
    collectionTabCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const targetTab = card.dataset.productTab;
            if (targetTab) {
                e.preventDefault();
                switchProductTab(targetTab);
                const explorer = document.getElementById('products-explorer');
                if (explorer) {
                    explorer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Editorial Our Work cards that target an in-page product tab
    const workTabCards = document.querySelectorAll('.work-card[data-work-tab]');
    workTabCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const targetTab = card.dataset.workTab;
            if (targetTab) {
                e.preventDefault();
                switchProductTab(targetTab);
                const productsSection = document.getElementById('products');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // ── Interactive Contact Section & WhatsApp Suite with Hindi Translation Support ──
    const WHATSAPP_PHONE = '918109097729';

    // Service Map: English to clear Hindi terminology
    const serviceHindiMap = {
        'Shadi / Wedding Cards': 'शादी कार्ड प्रिंटिंग (Wedding Cards)',
        'Flex & Poster Printing': 'फ्लेक्स बैनर एवं पोस्टर (Flex & Posters)',
        'School & PVC ID Cards': 'स्कूल / कॉलेज PVC आईडी कार्ड (ID Cards)',
        'Visiting Cards': 'विज़िटिंग / बिज़नेस कार्ड (Visiting Cards)',
        'Letterhead & Stationery': 'लेटरहेड एवं ऑफिशियल स्टेशनरी (Letterhead)',
        'General Printing Query': 'अन्य प्रिंटिंग कार्य (General Printing)'
    };

    // 1. Service Selection Chips
    let selectedService = 'Shadi / Wedding Cards';
    const serviceChips = document.querySelectorAll('.service-choice-chip');
    serviceChips.forEach(chip => {
        chip.addEventListener('click', () => {
            serviceChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            selectedService = chip.dataset.service || chip.textContent.trim();
        });
    });

    // 2. Contact Form WhatsApp Inquiry Sender with Hindi Translation Formatting
    const contactForm = document.getElementById('contact-glass-form');
    const btnWhatsappChat = document.getElementById('btn-whatsapp-chat');

    const sendFormToWhatsApp = () => {
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const messageInput = document.getElementById('contact-message');

        const name = nameInput ? nameInput.value.trim() : '';
        const contact = emailInput ? emailInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';

        const hindiService = serviceHindiMap[selectedService] || selectedService;

        // Structured Hindi & English message so the operator understands instantly
        let text = `*नमस्ते मयंक कंप्यूटर (Mayank Computer)* 🙏\n`;
        text += `*वेबसाइट से नई प्रिंटिंग पूछताछ (New Inquiry):*\n\n`;
        text += `📋 *काम का प्रकार (Service):* ${hindiService}\n`;
        text += `👤 *ग्राहक का नाम (Customer Name):* ${name || 'ग्राहक (Customer)'}\n`;
        if (contact) {
            text += `📞 *संपर्क नंबर / ईमेल (Contact):* ${contact}\n`;
        }
        text += `📝 *ग्राहक की आवश्यकता (Requirement / Message):*\n`;
        if (message) {
            text += `"${message}"\n\n`;
        } else {
            text += `"कृपया इस सेवा के सैंपल, रेट और समय की जानकारी साझा करें।"\n\n`;
        }
        text += `👉 *(ऑपरेटर कृपया रेट और सैंपल की जानकारी ग्राहक को भेजें)*`;

        window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    };

    if (btnWhatsappChat) {
        btnWhatsappChat.addEventListener('click', (e) => {
            e.preventDefault();
            sendFormToWhatsApp();
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value.trim() || 'Valued Customer';
            alert(`धन्यवाद, ${name}! आपकी इन्क्वायरी प्राप्त हो गई है। आप तुरंत जानकारी के लिए व्हाट्सएप पर भी चैट कर सकते हैं।`);
            contactForm.reset();
        });
    }

    // 3. Floating Interactive WhatsApp Assistant Widget
    const waWidget = document.getElementById('wa-floating-widget');
    const waTrigger = document.getElementById('wa-floating-trigger');
    const waClose = document.getElementById('wa-chat-close');
    const waCustomInput = document.getElementById('wa-custom-input');
    const waSendBtn = document.getElementById('wa-custom-send-btn');
    const waQuickBtns = document.querySelectorAll('.wa-quick-btn');

    if (waTrigger && waWidget) {
        waTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            waWidget.classList.toggle('is-open');
            if (waWidget.classList.contains('is-open')) {
                setTimeout(() => waCustomInput?.focus(), 200);
            }
        });
    }

    if (waClose && waWidget) {
        waClose.addEventListener('click', (e) => {
            e.stopPropagation();
            waWidget.classList.remove('is-open');
        });
    }

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (waWidget && waWidget.classList.contains('is-open') && !waWidget.contains(e.target)) {
            waWidget.classList.remove('is-open');
        }
    });

    // Quick Option Click in Floating Widget
    waQuickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.dataset.text || btn.textContent.trim();
            window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
            waWidget?.classList.remove('is-open');
        });
    });

    // Send custom message from floating widget in Hindi format
    const sendFloatingWaMessage = () => {
        const msg = waCustomInput?.value.trim();
        let text = '';
        if (msg) {
            text = `*नमस्ते मयंक कंप्यूटर!* 🙏\n\n📝 *ग्राहक का संदेश (Customer Message):*\n"${msg}"\n\n(कृपया इस प्रिंटिंग कार्य के लिए रेट और जानकारी बताएं)`;
        } else {
            text = `*नमस्ते मयंक कंप्यूटर!* 🙏\nमुझे शादी कार्ड, फ्लेक्स बैनर, पोस्टर या आईडी कार्ड प्रिंटिंग की जानकारी चाहिए।`;
        }
        window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
        if (waCustomInput) waCustomInput.value = '';
        waWidget?.classList.remove('is-open');
    };

    if (waSendBtn) {
        waSendBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sendFloatingWaMessage();
        });
    }

    if (waCustomInput) {
        waCustomInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendFloatingWaMessage();
            }
        });
    }
});


