/**
 * Free Fire Tournament Website
 * Registration and interaction handlers
 */

// ==================== CONFIGURATION ====================
const REGISTRATION_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc_EfDCet8LdAIeVDfUxzak8hydJGWlFb9x3CsGAUXT37zjPA/viewform?usp=publish-editor';

// ==================== FUNCTIONS ====================

/**
 * Opens registration form in a new tab
 */
function openRegistration() {
    window.open(REGISTRATION_URL, '_blank');
}

/**
 * Smooth scroll to section
 * @param {string} targetId - ID of target section
 */
function smoothScrollTo(targetId) {
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const navHeight = 80;
        const targetPosition = targetSection.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Update navbar on scroll
 */
function handleNavScroll() {
    const nav = document.querySelector('.nav');
    const scrolled = window.pageYOffset > 50;
    
    if (scrolled) {
        nav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
        nav.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
        nav.style.boxShadow = 'none';
        nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    }
}

/**
 * Animate elements on scroll
 */
function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .prize, .rule, .instruction');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(element);
    });
}

// ==================== EVENT LISTENERS ====================

/**
 * Initialize all event listeners when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // Registration buttons
    const registrationButtons = [
        document.getElementById('btn-nav'),
        document.getElementById('btn-hero'),
        document.getElementById('btn-footer')
    ];
    
    registrationButtons.forEach(button => {
        if (button) {
            button.addEventListener('click', openRegistration);
        }
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav__link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            smoothScrollTo(targetId);
        });
    });
    
    // Scroll effects
    window.addEventListener('scroll', handleNavScroll);
    
    // Scroll animations
    animateOnScroll();
});
