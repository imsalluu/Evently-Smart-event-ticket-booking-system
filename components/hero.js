document.getElementById('hero-placeholder').outerHTML = `
<header id="hero" class="hero">
    <div class="container hero-container">
        <div class="hero-content">
            <span class="badge"><i class="ri-star-smile-fill"></i> YOUR NEXT EXPERIENCE STARTS HERE</span>
            <h1 class="hero-title">
                Discover Events.<br>
                <span class="highlight">Book Experiences.</span><br>
                Make Memories.
            </h1>
            <p class="hero-subtitle">
                Find the best events happening around you, choose your tickets, and secure your spot in just a few clicks.
            </p>
            <div class="hero-buttons">
                <a href="#featured-events" class="btn btn-primary btn-lg">Explore Events</a>
                <a href="#how-it-works" class="btn btn-secondary btn-lg">How It Works</a>
            </div>
            
            <div class="trust-indicators">
                <div class="trust-item">
                    <i class="ri-user-heart-line"></i>
                    <span><strong>10,000+</strong> Event Lovers</span>
                </div>
                <div class="trust-item">
                    <i class="ri-calendar-check-line"></i>
                    <span><strong>500+</strong> Events</span>
                </div>
                <div class="trust-item">
                    <i class="ri-star-fill"></i>
                    <span><strong>4.9/5</strong> User Rating</span>
                </div>
            </div>
        </div>
        
        <div class="hero-visual">
            <div class="main-event-card">
                <img src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800" alt="Summer Music Festival" class="main-event-img">
                <div class="main-event-details">
                    <h3>Summer Music Festival</h3>
                    <p class="event-meta"><i class="ri-calendar-2-line"></i> August 25, 2026</p>
                    <p class="event-meta"><i class="ri-map-pin-line"></i> Dhaka, Bangladesh</p>
                    <div class="event-bottom">
                        <span class="event-price">From ৳500</span>
                        <button class="btn btn-primary btn-sm hero-book-btn">Book Now</button>
                    </div>
                </div>
            </div>
            
            <!-- Floating Elements -->
            <div class="floating-card float-1">
                <div class="float-icon icon-purple"><i class="ri-ticket-2-fill"></i></div>
                <div>
                    <h4>2.5K+</h4>
                    <p>Tickets Sold</p>
                </div>
            </div>
            
            <div class="floating-card float-2">
                <div class="float-icon icon-orange"><i class="ri-fire-fill"></i></div>
                <div>
                    <h4>Hurry!</h4>
                    <p>Almost Sold Out</p>
                </div>
            </div>
            
            <div class="floating-card float-3">
                <div class="float-icon icon-yellow"><i class="ri-star-fill"></i></div>
                <div>
                    <h4>4.9</h4>
                    <p>★★★★★</p>
                </div>
            </div>
        </div>
    </div>
</header>

`;
