/* js/main.js */

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const heroHeight = document.querySelector('#hero').offsetHeight;

    // Navbar scroll effect
    const handleScroll = () => {
        if (window.scrollY > heroHeight - nav.offsetHeight - 20) { // -20 for a small buffer
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Placeholder for other main JS functionalities (e.g., interactive elements, animations)
});
