document.addEventListener('DOMContentLoaded', () => {
    // Current Year for Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu ul li a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });


    // Fade-in elements on scroll (simple custom implementation instead of importing AOS)
    const fadeElements = document.querySelectorAll('.section-header, .gallery-item, .info-text, .info-media, .form-container, .schedule-day');

    const fadeInOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, fadeInOptions);

    fadeElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        fadeInObserver.observe(el);
    });

    // Contact icons logic
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const emailBtn = document.getElementById('email-btn');
    const contactInfoDisplay = document.getElementById('contact-info-display');

    if (whatsappBtn && emailBtn && contactInfoDisplay) {
        whatsappBtn.addEventListener('click', (e) => {
            e.preventDefault();
            contactInfoDisplay.innerHTML = `
                <p><strong><i class="ph-fill ph-whatsapp-logo"></i> WhatsApp:</strong></p>
                <p>Prof. Patricia Alarcón: 2262576902</p>
                <p>Prof. Silvia E. Guillot: 2262575731</p>
            `;
            contactInfoDisplay.classList.add('active');
        });

        emailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            contactInfoDisplay.innerHTML = `
                <p><strong><i class="ph-fill ph-envelope-simple"></i> Email:</strong></p>
                <p>ejtnecochea@gmail.com</p>
            `;
            contactInfoDisplay.classList.add('active');
        });
    }
});

// Programación Tabs Function
window.openTab = (tabName, event) => {
    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.getElementById(tabName).classList.add("active");
    event.currentTarget.classList.add("active");
};

// --- SPA View Routing ---
function handleRouting() {
    const hash = window.location.hash;
    const views = document.querySelectorAll('.view-section');
    let targetViewId = 'view-home'; // default view

    if (hash && hash.startsWith('#view-')) {
        targetViewId = hash.substring(1);
    }

    const targetView = document.getElementById(targetViewId);
    
    if (targetView) {
        views.forEach(view => {
            view.classList.remove('active');
        });
        targetView.classList.add('active');
        
        // Scroll to top only if it's a new main view change
        if (hash && hash.startsWith('#view-')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
    
    // If it's not a view hash but an anchor in the home page (like #encuentros), 
    // we make sure home view is active, then the browser naturally scrolls to it.
    if (hash && !hash.startsWith('#view-') && hash !== '') {
        setTimeout(() => {
            const anchor = document.querySelector(hash);
            if (anchor) {
                anchor.scrollIntoView({ behavior: 'smooth' });
            }
        }, 50);
    }
}

window.addEventListener('hashchange', handleRouting);
// Ensure correct view on initial load
window.addEventListener('load', handleRouting);
