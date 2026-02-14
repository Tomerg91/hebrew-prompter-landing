// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after revealing
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // FAQ accordion toggle
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const item = button.parentElement;
            const isOpen = item.classList.contains('open');

            // Close all items
            document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
            document.querySelectorAll('.faq-question').forEach(el => el.setAttribute('aria-expanded', 'false'));

            // Open clicked item if it was closed
            if (!isOpen) {
                item.classList.add('open');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Mobile hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileOverlay = document.querySelector('.mobile-nav-overlay');

    function toggleMobileNav() {
        const isOpen = hamburger.classList.contains('active');
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', !isOpen);
        document.body.style.overflow = isOpen ? '' : 'hidden';
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileNav);
        mobileOverlay.addEventListener('click', toggleMobileNav);
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mobileNav.classList.contains('active')) {
                    toggleMobileNav();
                }
            });
        });
    }

    // Animated mockup word highlighting
    const mockupWords = document.querySelectorAll('.mockup-word');
    if (mockupWords.length > 0) {
        let currentIndex = 4; // Start at "נדבר" (already active in HTML)
        setInterval(() => {
            mockupWords.forEach((w, i) => {
                w.classList.remove('active');
                if (i <= currentIndex) {
                    w.classList.add('done');
                } else {
                    w.classList.remove('done');
                }
            });
            currentIndex = (currentIndex + 1) % mockupWords.length;
            if (currentIndex === 0) {
                mockupWords.forEach(w => w.classList.remove('done'));
            }
            mockupWords[currentIndex].classList.add('active');
        }, 800);
    }

    // Handle Navbar transparency on scroll
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(0, 0, 0, 0.8)';
            nav.style.padding = '0.75rem 0';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.5)';
            nav.style.padding = '1.25rem 0';
        }
    });
});
