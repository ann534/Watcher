// script.js - Modern Website Template Interactivity

// Sticky Navbar Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
});

// Smooth Scroll for Anchor Links
const links = document.querySelectorAll('a[href^="#"]');
for (const link of links) {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Scroll-triggered Fade-in Animation
function handleFadeIn() {
    const fadeEls = document.querySelectorAll('.fade-in');
    const triggerBottom = window.innerHeight * 0.9;
    fadeEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < triggerBottom) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', handleFadeIn);
window.addEventListener('load', handleFadeIn);

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Basic validation
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    let valid = true;
    // Name required
    if (!name) {
        contactForm.name.style.borderColor = 'red';
        valid = false;
    } else {
        contactForm.name.style.borderColor = '';
    }
    // Email required & format
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        contactForm.email.style.borderColor = 'red';
        valid = false;
    } else {
        contactForm.email.style.borderColor = '';
    }
    // Message required
    if (!message) {
        contactForm.message.style.borderColor = 'red';
        valid = false;
    } else {
        contactForm.message.style.borderColor = '';
    }
    if (valid) {
        formSuccess.style.display = 'block';
        contactForm.reset();
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 3500);
    }
});

// Set current year in footer
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

// End of script.js
