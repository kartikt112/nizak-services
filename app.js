/* 
  Nizak Cleaning Services - Main Logic
*/

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Icons
    lucide.createIcons();

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
        closeMenuBtn.addEventListener('click', toggleMenu);

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    // 3. Sticky Navbar Observer
    const navbar = document.getElementById('navbar');
    const heroSection = document.querySelector('.hero');

    if (navbar && heroSection) {
        const observerOptions = {
            root: null,
            rootMargin: '-80px 0px 0px 0px', // Trigger exactly after nav height
            threshold: 0
        };

        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        }, observerOptions);

        navObserver.observe(heroSection);

        // Initial check in case of mid-page load
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
    }

    // 4. Global Modal Logic
    const popupTriggers = document.querySelectorAll('.trigger-popup');
    const globalModal = document.getElementById('globalModal');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    const modalBackdrop = document.querySelector('.modal-backdrop');

    function openModal(e) {
        if (e) e.preventDefault();
        globalModal.classList.remove('hidden');
        // Small delay to allow display flex to apply before opacity transition
        setTimeout(() => {
            globalModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 10);
    }

    function closeModal() {
        globalModal.classList.remove('active');
        setTimeout(() => {
            globalModal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300); // match duration-300
    }

    popupTriggers.forEach(btn => {
        btn.addEventListener('click', openModal);
    });

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    // Form Submissions (Prevent default for demo)
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"] span.btn-text');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';

            setTimeout(() => {
                btn.innerText = 'Quote Requested ✓';
                setTimeout(() => {
                    btn.innerText = originalText;
                    form.reset();
                    if (form.id === 'popupForm') closeModal();
                }, 2000);
            }, 1000);
        });
    });

    // 5. GSAP Animations Registration
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
        // Hero Section
        gsap.fromTo('.slide-up-anim',
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.2
            }
        );

        // Standard fade up for sections
        const revealElements = document.querySelectorAll('.gs-reveal');
        revealElements.forEach((el) => {
            gsap.fromTo(el,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Number Counters
        const counters = document.querySelectorAll('.ticker-num');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));

            ScrollTrigger.create({
                trigger: counter,
                start: "top 90%",
                once: true,
                onEnter: () => {
                    gsap.to(counter, {
                        innerHTML: target,
                        duration: 2,
                        snap: { innerHTML: 1 },
                        ease: "power2.inOut",
                        onUpdate: function () {
                            counter.innerHTML = Math.round(this.targets()[0].innerHTML) + "+";
                        }
                    });
                }
            });
        });

    });

    // 6. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Get offset top minus navbar height
                const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
