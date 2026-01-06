/**
 * SCHWARZ Metzgerei - Premium German Butcher Shop
 * Main JavaScript - Animations & Interactivity
 */

// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHero();
    initScrollReveal();
    initParallax();
    initHorizontalScroll();
    initSmoothScroll();
});

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const nav = document.getElementById('nav');
    const mobileToggle = document.getElementById('mobileToggle');

    // Scroll effect for navigation
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // Mobile toggle
    if (mobileToggle) {
        const navLinks = document.querySelector('.nav__links');

        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = document.body.style.overflow === 'hidden' ? '' : 'hidden';
        });

        // Close menu when clicking a link
        const links = document.querySelectorAll('.nav__link');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

// ============================================
// HERO SECTION
// ============================================
function initHero() {
    const hero = document.querySelector('.hero');

    // Trigger loaded state after image loads
    const heroImage = hero.querySelector('.hero__background img');

    if (heroImage.complete) {
        hero.classList.add('loaded');
    } else {
        heroImage.addEventListener('load', () => {
            hero.classList.add('loaded');
        });
    }

    // Subtle parallax on hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrolled < heroHeight) {
            const parallaxValue = scrolled * 0.4;
            heroImage.style.transform = `scale(1.1) translateY(${parallaxValue}px)`;
        }
    }, { passive: true });
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay for timeline items
                const delay = entry.target.closest('.craft__timeline')
                    ? index * 150
                    : 0;

                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);

                // Unobserve after revealing
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

// ============================================
// PARALLAX EFFECTS
// ============================================
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    // Use requestAnimationFrame for smooth performance
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax(parallaxElements);
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

function updateParallax(elements) {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;

    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax) || 0.1;

        // Only animate if element is in viewport
        if (rect.top < windowHeight && rect.bottom > 0) {
            const yPos = (rect.top - windowHeight / 2) * speed;
            el.style.transform = `translateY(${yPos}px)`;
        }
    });
}

// ============================================
// HORIZONTAL SCROLL (Selection Section)
// ============================================
function initHorizontalScroll() {
    const track = document.getElementById('selectionTrack');
    const leftBtn = document.getElementById('scrollLeft');
    const rightBtn = document.getElementById('scrollRight');

    if (!track || !leftBtn || !rightBtn) return;

    const scrollAmount = 400; // pixels to scroll

    leftBtn.addEventListener('click', () => {
        track.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    rightBtn.addEventListener('click', () => {
        track.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Keyboard navigation
    track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else if (e.key === 'ArrowRight') {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    });

    // Mouse drag functionality
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener('mousedown', (e) => {
        isDown = true;
        track.style.cursor = 'grabbing';
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });

    track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });

    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5;
        track.scrollLeft = scrollLeft - walk;
    });

    // Touch events for mobile
    let touchStartX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
        const touchX = e.touches[0].clientX;
        const diff = touchStartX - touchX;
        track.scrollLeft += diff;
        touchStartX = touchX;
    }, { passive: true });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Skip if it's just "#" or an empty anchor
            if (href === '#' || href.length <= 1) return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// FLOATING ANIMATION ENHANCEMENT
// ============================================
function addFloatingAnimation() {
    const floatingElements = document.querySelectorAll('.floating, .floating-delayed');

    floatingElements.forEach((el, index) => {
        // Add slight rotation variation
        el.style.animationDelay = `${index * 0.5}s`;
    });
}

// ============================================
// CURSOR EFFECTS (Optional enhancement)
// ============================================
function initCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .selection__card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
        });
    });
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for resize events
function debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle resize events
window.addEventListener('resize', debounce(() => {
    // Recalculate any size-dependent animations
    initParallax();
}));

// ============================================
// PRELOAD CRITICAL IMAGES
// ============================================
function preloadImages() {
    const criticalImages = [
        'images/hero-wagyu.png'
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Run preload on DOM ready
preloadImages();
