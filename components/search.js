document.getElementById('search-placeholder').outerHTML = `
<section id="search-panel-section" class="search-panel-container">
    <div class="container">
        <div class="search-panel">
            <h3 class="search-title">Find Your Perfect Event</h3>
            <form id="search-form" class="search-form">
                <div class="search-group">
                    <i class="ri-search-line"></i>
                    <input type="text" id="search-keyword" placeholder="Search concerts, seminars..." autocomplete="off">
                </div>
                <div class="search-group">
                    <i class="ri-map-pin-line"></i>
                    <input type="text" id="search-location" placeholder="Dhaka" autocomplete="off">
                </div>
                <div class="search-group">
                    <i class="ri-calendar-event-line"></i>
                    <input type="date" id="search-date">
                </div>
                <div class="search-group">
                    <i class="ri-layout-grid-line"></i>
                    <select id="search-category">
                        <option value="">All Categories</option>
                        <option value="Music">Music</option>
                        <option value="Technology">Technology</option>
                        <option value="Business">Business</option>
                        <option value="Sports">Sports</option>
                        <option value="Education">Education</option>
                        <option value="Culture">Culture</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary search-btn">Search Events</button>
            </form>
        </div>
    </div>
</section>

`;
