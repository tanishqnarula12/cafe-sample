document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor ---
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    // Check if not on touch device
    if (window.matchMedia("(pointer: fine)").matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let followerX = mouseX;
        let followerY = mouseY;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function updateCursor() {
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            
            cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            cursorFollower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
            
            requestAnimationFrame(updateCursor);
        }
        requestAnimationFrame(updateCursor);
        
        // Add hover effect for interactive elements
        const iteractives = document.querySelectorAll('a, button, input, textarea, select');
        iteractives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('bx-moon');
            themeIcon.classList.add('bx-sun');
        } else {
            themeIcon.classList.remove('bx-sun');
            themeIcon.classList.add('bx-moon');
        }
    });

    // --- Menu Filtering ---
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                // Animate out
                gsap.to(card, {
                    opacity: 0,
                    y: 20,
                    duration: 0.3,
                    onComplete: () => {
                        if (filter === 'all' || card.getAttribute('data-category') === filter) {
                            card.style.display = 'block';
                            // Animate in
                            gsap.to(card, {
                                opacity: 1,
                                y: 0,
                                duration: 0.4,
                                ease: "power2.out"
                            });
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    });

    // --- GSAP Animations ---
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animation
    const heroTl = gsap.timeline();
    
    heroTl.to(".reveal-text", {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5
    });

    // Scroll Animations for elements
    const revealUpElements = document.querySelectorAll('.reveal-up');
    revealUpElements.forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%", // when top of element hits 85% of viewport
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    const revealImgElements = document.querySelectorAll('.reveal-img');
    revealImgElements.forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            },
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // Horizontal Scroll for Gallery
    const track = document.querySelector('.gallery-track');
    if (track) {
        gsap.to(track, {
            scrollTrigger: {
                trigger: ".experience-section",
                start: "top center",
                end: "bottom center",
                scrub: 1, // Smooth scrubbing
            },
            x: () => -(track.scrollWidth - window.innerWidth + 100),
            ease: "none"
        });
    }

    // Parallax effect on about images
    gsap.to('.main-img', {
        scrollTrigger: {
            trigger: '.about-section',
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        y: -50,
        ease: "none"
    });
    
    gsap.to('.sub-img', {
        scrollTrigger: {
            trigger: '.about-section',
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        y: 30,
        ease: "none"
    });
});
