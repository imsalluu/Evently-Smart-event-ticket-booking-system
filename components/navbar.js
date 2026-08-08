document.getElementById('navbar-placeholder').outerHTML = `
<nav class="navbar" id="navbar">
    <div class="nav-container">
        <a href="#" class="logo">
            <i class="ri-ticket-2-fill logo-icon"></i>
            <span>Eventify</span>
        </a>
        
        <ul class="nav-links">
            <li><a href="#hero" class="active">Home</a></li>
            <li><a href="#featured-events">Events</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#faq">About</a></li>
        </ul>
        
        <div class="nav-actions">
            <a href="#login" class="nav-link btn-login">Login</a>
            <a href="#register" class="btn btn-primary btn-register">Register</a>
            <a href="admin/admin-login.html" class="nav-link btn-admin">Admin Login</a>
        </div>

        <button class="mobile-menu-toggle" aria-label="Toggle Menu">
            <i class="ri-menu-line"></i>
        </button>
    </div>
    
    <!-- Mobile Navigation Menu -->
    <div class="mobile-nav" id="mobile-nav">
        <ul class="mobile-nav-links">
            <li><a href="#hero" class="mobile-link active">Home</a></li>
            <li><a href="#featured-events" class="mobile-link">Events</a></li>
            <li><a href="#categories" class="mobile-link">Categories</a></li>
            <li><a href="#how-it-works" class="mobile-link">How It Works</a></li>
            <li><a href="#faq" class="mobile-link">About</a></li>
            <li class="mobile-divider"></li>
            <li><a href="#login" class="mobile-link">Login</a></li>
            <li><a href="#register" class="mobile-link">Register</a></li>
            <li><a href="admin/admin-login.html" class="mobile-link">Admin Login</a></li>
        </ul>
    </div>
</nav>

`;
