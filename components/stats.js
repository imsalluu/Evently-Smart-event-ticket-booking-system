document.getElementById('stats-placeholder').outerHTML = `
<section id="stats" class="section stats-section">
    <div class="container">
        <div class="stats-grid">
            <div class="stat-item">
                <h2 class="stat-number" data-target="10000">0</h2>
                <span class="stat-plus">+</span>
                <p>Happy Users</p>
            </div>
            <div class="stat-item">
                <h2 class="stat-number" data-target="500">0</h2>
                <span class="stat-plus">+</span>
                <p>Events</p>
            </div>
            <div class="stat-item">
                <h2 class="stat-number" data-target="25000">0</h2>
                <span class="stat-plus">+</span>
                <p>Tickets Sold</p>
            </div>
            <div class="stat-item">
                <h2 class="stat-number" data-target="4.9" data-decimal="true">0</h2>
                <span class="stat-slash">/5</span>
                <p>Average Rating</p>
            </div>
        </div>
    </div>
</section>

`;
