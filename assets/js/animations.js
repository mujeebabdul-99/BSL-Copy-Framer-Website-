// GSAP Animations
// This file contains all GSAP animations for the website

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// GSAP Animations
function initGSAPAnimations() {
    // Hero section animations
    const heroTimeline = gsap.timeline();
    
    // Animate hero title words
    heroTimeline
        .from('.hero-title .word', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        })
        .from('.hero-content h6', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4")
        .from('.hero-cta', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.2");

    // About section animations
    gsap.from('.about-title', {
        scrollTrigger: {
            trigger: '.about-title',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from('.about-main-content', {
        scrollTrigger: {
            trigger: '.about-main-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Stats animation
    gsap.from('.stat-item', {
        scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Services section animations
    gsap.from('.services-title', {
        scrollTrigger: {
            trigger: '.services-title',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from('.services-content', {
        scrollTrigger: {
            trigger: '.services-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Hand carry section animations
    gsap.from('.hand-carry-content', {
        scrollTrigger: {
            trigger: '.hand-carry-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Consulting section animations
    gsap.from('.consulting-content', {
        scrollTrigger: {
            trigger: '.consulting-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // FAQ section animations
    gsap.from('.faq-content', {
        scrollTrigger: {
            trigger: '.faq-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Contact section animations
    gsap.from('.contact-content', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Clients section animations
    gsap.from('.clients-partners', {
        scrollTrigger: {
            trigger: '.clients-partners',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Footer animations
    gsap.from('.footer-content', {
        scrollTrigger: {
            trigger: '.footer-content',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, checking GSAP...');
    
    // Only initialize GSAP animations if GSAP is loaded
    if (typeof gsap !== 'undefined') {
        console.log('GSAP loaded successfully');
        // Small delay to ensure DOM is fully ready
        setTimeout(() => {
            console.log('Initializing GSAP animations...');
            initGSAPAnimations();
        }, 100);
    } else {
        console.warn('GSAP not loaded, showing fallback');
        // Fallback: show all elements if GSAP fails
        const hiddenElements = document.querySelectorAll('.hero-title .word, .hero-content h6, .hero-cta, .about-title, .about-main-content, .stats-grid, .services-title, .services-content, .hand-carry-content, .consulting-content, .faq-content, .contact-content, .clients-partners, .footer-content');
        hiddenElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }
});
