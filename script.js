function fitToScreen() {
    const container = document.querySelector('.presentation-container');
    const screenWidth = window.innerWidth;
    
    // The slide is 1920px wide + we want a little margin (40px on each side = 2000)
    const targetWidth = 2000; 
    
    if (screenWidth < targetWidth) {
        // Zoom accepts a raw number (e.g., 0.75 for 75%) which is universally supported
        const scale = screenWidth / targetWidth;
        container.style.zoom = scale;
    } else {
        container.style.zoom = 1;
    }
}

// Apply the fit logic on load and resize
window.addEventListener('resize', fitToScreen);
document.addEventListener('DOMContentLoaded', fitToScreen);

// CRITICAL FOR PDF: Reset zoom right before printing so the PDF comes out at perfect 1920x1080
window.addEventListener('beforeprint', () => {
    document.querySelector('.presentation-container').style.zoom = 1;
});

// Re-apply the zoom after the print dialog closes
window.addEventListener('afterprint', fitToScreen);

// === INTERACTIVE SCROLL ANIMATIONS ===
// Uses a lightweight IntersectionObserver to trigger CSS animations when slides appear
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of the slide is visible
};

const slideObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.slide').forEach(slide => {
        slideObserver.observe(slide);
    });
});
