/**
 * Dashboard Page Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c📊 Dashboard Loaded', 'color: #ef4444; font-size: 14px; font-weight: bold;');

    // Mobile sidebar toggle
    initMobileSidebar();

    // Setup project cards
    setTimeout(setupProjectCards, 100);
});

/**
 * Initialize mobile sidebar toggle
 */
function initMobileSidebar() {
    // Add mobile menu button (for mobile view)
    if (window.innerWidth <= 768) {
        const pageHeader = document.querySelector('.page-header-content');
        if (pageHeader) {
            const menuBtn = document.createElement('button');
            menuBtn.className = 'btn btn-icon';
            menuBtn.innerHTML = `
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="3" y1="6" x2="17" y2="6"/>
                    <line x1="3" y1="12" x2="17" y2="12"/>
                    <line x1="3" y1="18" x2="17" y2="18"/>
                </svg>
            `;
            menuBtn.setAttribute('aria-label', 'Toggle menu');

            menuBtn.addEventListener('click', () => {
                const sidebar = document.querySelector('.sidebar');
                if (sidebar) {
                    sidebar.classList.toggle('open');
                }
            });

            pageHeader.insertBefore(menuBtn, pageHeader.firstChild);
        }
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            const sidebar = document.querySelector('.sidebar');
            const isClickInsideSidebar = sidebar && sidebar.contains(e.target);
            const isClickOnMenuBtn = e.target.closest('.btn-icon');

            if (!isClickInsideSidebar && !isClickOnMenuBtn && sidebar && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        }
    });
}


/**
 * Project card interactions
 */
function setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            // Navigate to review page
            window.location.href = 'review.html';
        });
    });
}

// Call after DOM loaded
setTimeout(setupProjectCards, 100);
