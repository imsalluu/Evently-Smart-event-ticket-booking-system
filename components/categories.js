document.getElementById('categories-placeholder').outerHTML = `
<section id="categories" class="section bg-light">
    <div class="container">
        <div class="section-header">
            <h2>Explore Event Categories</h2>
            <p>Find something exciting for every interest.</p>
        </div>
        
        <div class="categories-grid">
            <a href="#" class="category-card" data-category="Music">
                <div class="category-icon"><i class="ri-music-2-line"></i></div>
                <h3>Music</h3>
                <p>120 Events</p>
            </a>
            <a href="#" class="category-card" data-category="Sports">
                <div class="category-icon"><i class="ri-basketball-line"></i></div>
                <h3>Sports</h3>
                <p>85 Events</p>
            </a>
            <a href="#" class="category-card" data-category="Technology">
                <div class="category-icon"><i class="ri-macbook-line"></i></div>
                <h3>Technology</h3>
                <p>64 Events</p>
            </a>
            <a href="#" class="category-card" data-category="Business">
                <div class="category-icon"><i class="ri-briefcase-line"></i></div>
                <h3>Business</h3>
                <p>42 Events</p>
            </a>
            <a href="#" class="category-card" data-category="Education">
                <div class="category-icon"><i class="ri-book-read-line"></i></div>
                <h3>Education</h3>
                <p>58 Events</p>
            </a>
            <a href="#" class="category-card" data-category="Culture">
                <div class="category-icon"><i class="ri-globe-line"></i></div>
                <h3>Culture</h3>
                <p>30 Events</p>
            </a>
        </div>
    </div>
</section>

`;
