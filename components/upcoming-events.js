document.getElementById('upcoming-events-placeholder').outerHTML = `
<section id="upcoming-events" class="section bg-light">
    <div class="container">
        <div class="section-header space-between">
            <div>
                <h2>Upcoming Events</h2>
                <p>Book your spot for the next big thing.</p>
            </div>
            <a href="#" class="view-all-link">View All Upcoming Events <i class="ri-arrow-right-line"></i></a>
        </div>
        
        <div class="upcoming-events-list" id="upcoming-events-container">
            <!-- Upcoming events populated by JS -->
        </div>
    </div>
</section>

`;
