document.getElementById('featured-events-placeholder').outerHTML = `
<section id="featured-events" class="section">
    <div class="container">
        <div class="section-header space-between">
            <div>
                <h2>Featured Events</h2>
                <p>Don't miss the experiences everyone is talking about.</p>
            </div>
            <a href="#" class="view-all-link">View All Events <i class="ri-arrow-right-line"></i></a>
        </div>
        
        <div class="events-grid" id="featured-events-container">
            <!-- Events will be populated by JavaScript -->
            <div class="loading-spinner"></div>
        </div>
    </div>
</section>

`;
