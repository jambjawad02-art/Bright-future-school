// --- JavaScript for Animations ---

document.addEventListener('DOMContentLoaded', () => {

    // --- Triggering specific CSS animations ---
    // This is a conceptual example. You'd call these functions
    // or add logic to trigger animations based on user interaction,
    // scrolling, or other events.

    // Example: Triggering the hero section animation if it's on the page
    const heroSection = document.getElementById('hero-section');
    if (heroSection) {
        // You could add a class to trigger animations on load
        // For example, if your animations.css has:
        // .hero-section-animated .animated-promo h2 { animation: ... }
        // heroSection.classList.add('hero-section-animated');
        console.log("Hero section detected, ready for animation triggering.");
    }

    // Example: If you have a "sticky header" effect or animations triggered by scrolling
    // You might use a library like AOS (Animate On Scroll) or implement your own Intersection Observer logic here.
    // For instance, to fade in elements as they enter the viewport:

    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');
    if (animateOnScrollElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Optionally, unobserve after it's visible to save resources
                    // observer.unobserve(entry.target);
                } else {
                    // Remove class if you want it to animate out when scrolling away
                    // entry.target.classList.remove('is-visible');
                }
            });
        }, {
            threshold: 0.1 // Trigger when 10% of the element is visible
        });

        animateOnScrollElements.forEach(element => {
            observer.observe(element);
        });
        console.log(`Found ${animateOnScrollElements.length} elements to animate on scroll.`);
    }
    
    // Note: For the specific animation on the 'animated-promo' in index.html,
    // the CSS animations defined in 'css/animations.css' are already applied
    // directly to the elements via their selectors (e.g., .animated-promo h2).
    // This script (`animations.js`) would be for more dynamic or event-driven animations.

});
