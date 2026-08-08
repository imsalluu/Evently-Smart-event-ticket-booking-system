/**
 * EVENTIFY - SMART EVENT TICKET BOOKING SYSTEM
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // STATE & DATA
    // ==========================================
    let eventsData = [];
    
    // ==========================================
    // DOM ELEMENTS (Deferred loading)
    // ==========================================
    let navbar, mobileMenuToggle, mobileNav, mobileLinks, backToTopBtn, toastContainer;
    let searchForm, newsletterForm, featuredEventsContainer, upcomingEventsContainer;

    // ==========================================
    // INITIALIZATION
    // ==========================================
    assignDOM();
    init();

    function assignDOM() {
        navbar = document.getElementById('navbar');
        mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        mobileNav = document.getElementById('mobile-nav');
        mobileLinks = document.querySelectorAll('.mobile-link');
        backToTopBtn = document.getElementById('back-to-top');
        toastContainer = document.getElementById('toast-container');
        
        searchForm = document.getElementById('search-form');
        newsletterForm = document.getElementById('newsletter-form');
        
        featuredEventsContainer = document.getElementById('featured-events-container');
        upcomingEventsContainer = document.getElementById('upcoming-events-container');
    }

    function init() {
        fetchEvents();
        setupNavbar();
        setupScrollReveal();
        setupStatsCounter();
        setupTestimonialSlider();
        setupFAQ();
        setupForms();
        setupBackToTop();
        setupSmoothScroll();
    }

    // ==========================================
    // TOAST NOTIFICATIONS
    // ==========================================
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'ri-checkbox-circle-fill' : 'ri-error-warning-fill';
        
        toast.innerHTML = `
            <i class="${icon}"></i>
            <span class="toast-message">${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger reflow for animation
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    // ==========================================
    // DATA FETCHING & RENDERING
    // ==========================================
    function fetchEvents() {
        try {
            // Bypass CORS issues by using the global variable from mock_data/events.js
            if (typeof mockEventsData !== 'undefined') {
                eventsData = mockEventsData;
                
                renderFeaturedEvents(eventsData.filter(e => e.featured));
                renderUpcomingEvents(eventsData.filter(e => !e.featured).slice(0, 3));
                
                // Setup Category Filters
                setupCategoryFilters();
            } else {
                throw new Error("Mock data not found");
            }
        } catch (error) {
            console.error('Error loading events:', error);
            if (featuredEventsContainer) {
                featuredEventsContainer.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">Failed to load events. Please try again later.</p>';
            }
        }
    }

    function renderFeaturedEvents(events) {
        if (!featuredEventsContainer) return;
        
        if (events.length === 0) {
            featuredEventsContainer.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">No events found.</p>';
            return;
        }

        featuredEventsContainer.innerHTML = events.map(event => `
            <div class="event-card reveal">
                <div class="event-img-wrap">
                    <img src="${event.image}" alt="${event.title}" class="event-img">
                    <span class="event-category-badge">${event.category}</span>
                    <button class="event-fav-btn" aria-label="Add to favorites"><i class="ri-heart-line"></i></button>
                </div>
                <div class="event-content">
                    <h3 class="event-title">${event.title}</h3>
                    <div class="event-info">
                        <p><i class="ri-calendar-event-line"></i> ${event.date}</p>
                        <p><i class="ri-time-line"></i> ${event.time}</p>
                        <p><i class="ri-map-pin-line"></i> ${event.location}</p>
                    </div>
                    <div class="event-footer">
                        <div class="event-price-box">
                            <p>Starting from</p>
                            <h4>৳${event.price}</h4>
                        </div>
                        <button class="btn btn-primary btn-sm view-details-btn" data-id="${event.id}">View Details</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Attach event listeners to new buttons
        attachEventCardListeners();
        // Manually trigger reveal for newly added elements
        triggerReveal();
    }

    function renderUpcomingEvents(events) {
        if (!upcomingEventsContainer) return;
        
        upcomingEventsContainer.innerHTML = events.map(event => {
            // Extract Day and Month for UI
            const dateObj = new Date(event.date);
            const day = dateObj.getDate().toString().padStart(2, '0');
            const month = dateObj.toLocaleString('default', { month: 'short' });

            return `
                <div class="upcoming-card reveal">
                    <div class="upcoming-date">
                        <h4>${day}</h4>
                        <span>${month}</span>
                    </div>
                    <div class="upcoming-info">
                        <h3>${event.title}</h3>
                        <div class="upcoming-meta">
                            <span><i class="ri-map-pin-line"></i> ${event.location}</span>
                            <span><i class="ri-time-line"></i> ${event.time}</span>
                            <span class="text-primary">${event.category}</span>
                        </div>
                    </div>
                    <div class="upcoming-actions">
                        <span class="upcoming-price">৳${event.price}</span>
                        <button class="btn btn-primary btn-sm view-details-btn" data-id="${event.id}">Book Now</button>
                    </div>
                </div>
            `;
        }).join('');
        
        attachEventCardListeners();
        triggerReveal();
    }

    function attachEventCardListeners() {
        // Favorite buttons
        document.querySelectorAll('.event-fav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                btn.classList.toggle('active');
                
                const icon = btn.querySelector('i');
                if (btn.classList.contains('active')) {
                    icon.classList.remove('ri-heart-line');
                    icon.classList.add('ri-heart-fill');
                    showToast('Added to favorites!');
                } else {
                    icon.classList.remove('ri-heart-fill');
                    icon.classList.add('ri-heart-line');
                    showToast('Removed from favorites.');
                }
            });
        });

        // View Details / Book Now buttons
        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const eventId = parseInt(btn.getAttribute('data-id'));
                const event = eventsData.find(e => e.id === eventId);
                if (event) {
                    window.location.href = 'event-details.html?id=' + event.id;
                }
            });
        });
        
        // Hero Book Now button
        const heroBookBtn = document.querySelector('.hero-book-btn');
        if (heroBookBtn && eventsData.length > 0) {
            heroBookBtn.addEventListener('click', () => {
                window.location.href = 'event-details.html?id=' + eventsData[1].id;
            });
        }
    }

    function setupCategoryFilters() {
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const category = card.getAttribute('data-category');
                
                // Scroll to featured events section
                document.getElementById('featured-events').scrollIntoView({ behavior: 'smooth' });
                
                // Filter events
                const filtered = eventsData.filter(event => event.category === category);
                renderFeaturedEvents(filtered);
                
                showToast(`Showing ${category} events`);
            });
        });
    }

    // ==========================================
    // NAVBAR & MOBILE MENU
    // ==========================================
    function setupNavbar() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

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

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                mobileMenuToggle.querySelector('i').classList.replace('ri-close-line', 'ri-menu-line');
            });
        });
    }

    // ==========================================
    // FORMS VALIDATION
    // ==========================================
    function setupForms() {
        // Search Form
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const keyword = document.getElementById('search-keyword').value;
                const location = document.getElementById('search-location').value;
                const date = document.getElementById('search-date').value;
                const category = document.getElementById('search-category').value;
                
                if (!keyword && !location && !date && !category) {
                    showToast('Please enter at least one search criteria.', 'error');
                    return;
                }
                
                // Simulate search
                showToast('Searching events...');
                
                // Scroll to events
                setTimeout(() => {
                    document.getElementById('featured-events').scrollIntoView({ behavior: 'smooth' });
                }, 500);
            });
        }

        // Newsletter Form
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = document.getElementById('newsletter-email');
                const email = emailInput.value.trim();
                
                if (email === '' || !email.includes('@')) {
                    showToast('Please enter a valid email address.', 'error');
                    return;
                }
                
                showToast('Successfully subscribed to the newsletter!');
                emailInput.value = ''; // Clear input
            });
        }

        // Placeholder Links (Login/Register)
        document.querySelectorAll('.btn-login, .login-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('Login functionality will be connected to PHP backend later.');
            });
        });
        
        document.querySelectorAll('.btn-register, .register-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('Registration functionality will be connected to PHP backend later.');
            });
        });
    }

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================
    function setupScrollReveal() {
        const reveals = document.querySelectorAll('.reveal, .step-card, .feature-card, .faq-item');
        
        // Add reveal class to these elements initially if not present
        document.querySelectorAll('.step-card, .feature-card, .faq-item').forEach(el => {
            if(!el.classList.contains('reveal')) {
                el.classList.add('reveal');
            }
        });

        window.addEventListener('scroll', triggerReveal);
        triggerReveal(); // Trigger once on load
    }

    function triggerReveal() {
        const reveals = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    // ==========================================
    // STATS COUNTER ANIMATION
    // ==========================================
    function setupStatsCounter() {
        const statsSection = document.getElementById('stats');
        const counters = document.querySelectorAll('.stat-number');
        let animated = false;
        
        if (!statsSection) return;

        window.addEventListener('scroll', () => {
            const sectionTop = statsSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100 && !animated) {
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    const isDecimal = counter.getAttribute('data-decimal') === 'true';
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = isDecimal ? current.toFixed(1) : Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = isDecimal ? target.toFixed(1) : target;
                        }
                    };
                    
                    updateCounter();
                });
                animated = true;
            }
        });
    }

    // ==========================================
    // TESTIMONIAL SLIDER
    // ==========================================
    function setupTestimonialSlider() {
        const track = document.getElementById('testimonial-track');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const dotsContainer = document.getElementById('slider-dots');
        const cards = document.querySelectorAll('.testimonial-card');
        
        if (!track || cards.length === 0) return;

        let currentIndex = 0;
        
        // Calculate items per view based on window width
        const getItemsPerView = () => window.innerWidth <= 768 ? 1 : (window.innerWidth <= 1024 ? 2 : 3);
        
        const updateSlider = () => {
            const itemsPerView = getItemsPerView();
            const maxIndex = Math.max(0, cards.length - itemsPerView);
            
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;
            
            const cardWidth = cards[0].offsetWidth;
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            
            // Update dots
            document.querySelectorAll('.dot').forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        };

        // Create dots based on total items
        cards.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateSlider();
            });
            dotsContainer.appendChild(dot);
        });

        prevBtn.addEventListener('click', () => {
            currentIndex--;
            updateSlider();
        });

        nextBtn.addEventListener('click', () => {
            const itemsPerView = getItemsPerView();
            const maxIndex = cards.length - itemsPerView;
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; // Loop back
            }
            updateSlider();
        });

        window.addEventListener('resize', updateSlider);
        
        // Initial setup
        setTimeout(updateSlider, 100);
    }

    // ==========================================
    // FAQ ACCORDION
    // ==========================================
    function setupFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');
                
                // Close all
                faqItems.forEach(faq => faq.classList.remove('open'));
                
                // Open clicked if it wasn't open
                if (!isOpen) {
                    item.classList.add('open');
                }
            });
        });
    }

    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    function setupBackToTop() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // SMOOTH SCROLLING FOR NAV LINKS
    // ==========================================
    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    
                    // Highlight nav link
                    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
                    if (this.classList.contains('nav-link') || this.parentElement.parentElement.classList.contains('nav-links')) {
                         this.classList.add('active');
                    }
                    
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Active link on scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section, header');
            const scrollPos = window.scrollY + navbar.offsetHeight + 100;
            
            sections.forEach(section => {
                if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
                    const id = section.getAttribute('id');
                    document.querySelectorAll('.nav-links a').forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
    }
});
