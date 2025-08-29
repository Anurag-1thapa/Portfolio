// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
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

    // Add animation to project cards on hover
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Form submission handling
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Here you would typically send this data to a server
            console.log('Form submitted:', { name, email, message });

            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            
            // Clear form
            this.reset();
        });
    }

    // Theme toggle functionality
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const navbar = document.querySelector('.navbar');
    const hero = document.querySelector('.hero');
    const cards = document.querySelectorAll('.card');
    const footer = document.querySelector('footer');

    function setTheme(isDark) {
        if (isDark) {
            body.classList.add('dark-theme');
            body.classList.remove('light-theme');
            if (navbar) { navbar.classList.add('dark-theme'); navbar.classList.remove('light-theme'); }
            if (hero) { hero.classList.add('dark-theme'); hero.classList.remove('light-theme'); }
            if (footer) { footer.classList.add('dark-theme'); footer.classList.remove('light-theme'); }
            cards.forEach(card => { card.classList.add('dark-theme'); card.classList.remove('light-theme'); });
        } else {
            body.classList.add('light-theme');
            body.classList.remove('dark-theme');
            if (navbar) { navbar.classList.add('light-theme'); navbar.classList.remove('dark-theme'); }
            if (hero) { hero.classList.add('light-theme'); hero.classList.remove('dark-theme'); }
            if (footer) { footer.classList.add('light-theme'); footer.classList.remove('dark-theme'); }
            cards.forEach(card => { card.classList.add('light-theme'); card.classList.remove('dark-theme'); });
        }
        localStorage.setItem('isDarkTheme', isDark ? 'true' : 'false');
    }

    // Load theme from localStorage
    const savedTheme = localStorage.getItem('isDarkTheme');
    const isDark = savedTheme === 'true';
    setTheme(isDark);
    if (themeToggle) themeToggle.checked = isDark;

    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            setTheme(this.checked);
        });
    }

    // Navbar collapse on link click (for mobile)
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function(link) {
        link.addEventListener('click', function() {
            var navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse.classList.contains('show')) {
                var bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
                bsCollapse.hide();
            }
        });
    });

    // Remove profile section if present
    const profileSection = document.querySelector('.profile-section');
    if (profileSection) {
        profileSection.remove();
    }
});
