document.getElementById('newsletter-placeholder').outerHTML = `
<section class="section newsletter-section">
    <div class="container">
        <div class="newsletter-box">
            <div class="newsletter-text">
                <h2>Never Miss an Event</h2>
                <p>Subscribe to get updates about upcoming events, special offers and exclusive experiences.</p>
            </div>
            <form id="newsletter-form" class="newsletter-form">
                <input type="email" id="newsletter-email" placeholder="Enter your email address" required>
                <button type="submit" class="btn btn-primary">Subscribe</button>
            </form>
        </div>
    </div>
</section>

`;
