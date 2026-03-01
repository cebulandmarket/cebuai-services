// ===== CebuAI Services - Main JavaScript =====

(function() {
    'use strict';

    // --- Navbar Scroll ---
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleScroll() {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Mobile Menu ---
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // --- Scroll Animations ---
    function animateOnScroll() {
        var elements = document.querySelectorAll('[data-animate]');
        elements.forEach(function(el) {
            var rect = el.getBoundingClientRect();
            var windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 80) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', animateOnScroll, { passive: true });
    window.addEventListener('load', animateOnScroll);

    // --- Smooth Scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Contact Form (Web3Forms) ---
    var contactForm = document.getElementById('contactForm');
    var submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var formData = new FormData(contactForm);

            // Disable button
            submitBtn.disabled = true;
            submitBtn.querySelector('span').textContent = 'Sending...';

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                if (data.success) {
                    contactForm.innerHTML = '<div class="form-success">' +
                        '<h3>Message Sent!</h3>' +
                        '<p>Thanks for reaching out. We\'ll get back to you within 24 hours.</p>' +
                        '</div>';
                } else {
                    submitBtn.disabled = false;
                    submitBtn.querySelector('span').textContent = 'Send Inquiry';
                    alert('Something went wrong. Please try again or email us directly.');
                }
            })
            .catch(function() {
                submitBtn.disabled = false;
                submitBtn.querySelector('span').textContent = 'Send Inquiry';
                alert('Connection error. Please check your internet and try again.');
            });
        });
    }

})();
