document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       MOBILE MENU TOGGLE
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const menuIcon = document.getElementById('menu-icon');

    if (mobileMenuToggle && navLinksContainer) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            
            // Toggle icon menu / x
            if (navLinksContainer.classList.contains('active')) {
                menuIcon.setAttribute('data-lucide', 'x');
            } else {
                menuIcon.setAttribute('data-lucide', 'menu');
            }
            
            // Re-render the specific icon
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        // Close mobile menu when clicking any nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('active');
                menuIcon.setAttribute('data-lucide', 'menu');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            });
        });
    }

    /* ==========================================================================
       STICKY NAVBAR
       ========================================================================== */
    const navbarHeader = document.querySelector('.navbar-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbarHeader.classList.add('scrolled');
        } else {
            navbarHeader.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    // Register scroll-reveal items
    const revealElements = document.querySelectorAll('.scroll-reveal, .reveal-item');
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       SCROLL SPY (ACTIVE LINK HIGHLIGHTING)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Offset calculation to trigger link change slightly before entering
            if (window.scrollY >= (sectionTop - 250)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       DYNAMIC CODE TERMINAL HIGHLIGHT OR ANIMATION
       ========================================================================== */
    // Add custom interaction with code body
    const codeBody = document.querySelector('.code-body');
    if (codeBody) {
        codeBody.addEventListener('mouseenter', () => {
            codeBody.style.borderLeft = '2px solid var(--accent-purple)';
            codeBody.style.transition = 'border-left 0.2s ease';
        });
        codeBody.addEventListener('mouseleave', () => {
            codeBody.style.borderLeft = '2px solid transparent';
        });
    }

    /* ==========================================================================
       CONTACT FORM SUBMISSION WITH SIMULATION FEEDBACK
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formResponse = document.getElementById('form-response');
    const closeResponseBtn = document.getElementById('close-response-btn');
    const submitBtn = document.querySelector('.btn-submit');
    const submitIcon = document.getElementById('submit-icon');

    if (contactForm && formResponse) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather input fields
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const subjectInput = document.getElementById('subject').value.trim();
            const messageInput = document.getElementById('message').value.trim();

            if (!nameInput || !emailInput || !subjectInput || !messageInput) {
                return; // HTML5 validation handles this, but guard just in case
            }

            // Set loading state on submit button
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            const originalBtnHtml = submitBtn.innerHTML;
            
            // Simulate sending loader
            submitBtn.innerHTML = '<span>Sending...</span><i data-lucide="loader" class="spin-animation"></i>';
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }

            // Simulate server network latency (1.5 seconds)
            setTimeout(() => {
                // Show success modal overlay
                formResponse.classList.add('active');
                
                // Clear input values
                contactForm.reset();
                
                // Restore button state
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }, 1500);
        });

        // Close modal click event
        if (closeResponseBtn) {
            closeResponseBtn.addEventListener('click', () => {
                formResponse.classList.remove('active');
            });
        }
    }

    /* ==========================================================================
       INTERACTIVE SPOTLIGHT / PARALLAX DUST (MOUSE MOVE EFFECT)
       ========================================================================== */
    const glow1 = document.querySelector('.bg-glow-1');
    const glow2 = document.querySelector('.bg-glow-2');

    window.addEventListener('mousemove', (e) => {
        // Shift background gradients slightly based on mouse position to create perspective
        const moveX = (e.clientX - window.innerWidth / 2) * 0.03;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.03;

        if (glow1) {
            glow1.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
        if (glow2) {
            glow2.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
        }
    });
});

/* Add basic rotate animation keyframe dynamically for submitting loader icon */
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
.spin-animation {
    animation: spin 1s linear infinite;
    display: inline-block;
}
`;
document.head.appendChild(styleSheet);
