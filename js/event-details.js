document.addEventListener('DOMContentLoaded', () => {
    // Basic shared elements
    let toastContainer;

    // Initialize Page
    toastContainer = document.getElementById('toast-container');
    setupNavbar();
    loadEventDetails();

    function setupNavbar() {
        const navbar = document.getElementById('navbar');
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');
        
        if (!navbar) return;

        // Force background on subpages
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'var(--shadow-md)';

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        if (mobileMenuToggle && mobileNav) {
            mobileMenuToggle.addEventListener('click', () => {
                mobileNav.classList.toggle('open');
                const icon = mobileMenuToggle.querySelector('i');
                if (mobileNav.classList.contains('open')) {
                    icon.classList.remove('ri-menu-line');
                    icon.classList.add('ri-close-line');
                } else {
                    icon.classList.remove('ri-close-line');
                    icon.classList.add('ri-menu-line');
                }
            });
        }
    }

    function showToast(message, type = 'success') {
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'ri-checkbox-circle-fill' : 'ri-error-warning-fill';
        
        toast.innerHTML = `
            <i class="${icon}"></i>
            <span class="toast-message">${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    function loadEventDetails() {
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = urlParams.get('id');
        
        const loadingState = document.getElementById('loading-state');
        const errorState = document.getElementById('error-state');
        const eventContent = document.getElementById('event-content');

        // Verify ID exists and data is loaded
        if (!eventId || typeof mockEventsData === 'undefined') {
            loadingState.style.display = 'none';
            errorState.style.display = 'block';
            return;
        }

        // Find the event
        const event = mockEventsData.find(e => e.id == eventId);

        if (!event) {
            loadingState.style.display = 'none';
            errorState.style.display = 'block';
            return;
        }

        // Populate Data
        document.getElementById('detail-image').src = event.image;
        document.getElementById('detail-category').textContent = event.category;
        document.getElementById('detail-title').textContent = event.title;
        document.getElementById('detail-desc').textContent = event.description;
        
        document.getElementById('detail-date').textContent = event.date;
        document.getElementById('detail-time').textContent = event.time;
        document.getElementById('detail-location').textContent = event.location;
        document.getElementById('detail-seats').textContent = `${event.availableSeats} Seats Left`;
        document.getElementById('detail-price').textContent = `৳${event.price}`;

        // Add event listener to Book button
        const bookBtn = document.getElementById('detail-book-btn');
        if (bookBtn) {
            bookBtn.addEventListener('click', () => {
                showToast('Please login to continue booking.', 'error');
            });
        }

        // Show Content
        loadingState.style.display = 'none';
        eventContent.style.display = 'block';
    }
});
