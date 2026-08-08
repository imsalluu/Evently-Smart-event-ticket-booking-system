/**
 * Admin Global Layout
 * Injects the Sidebar and Top Header into the page
 */

const sidebarHTML = `
<aside class="admin-sidebar" id="sidebar">
    <div class="sidebar-header">
        <a href="dashboard.html" class="sidebar-logo">
            <span class="logo-text">Eventify</span>
            <span class="logo-icon">E</span>
        </a>
    </div>
    <div class="sidebar-menu">
        <ul class="menu-list">
            <li><a href="dashboard.html" class="menu-item" data-page="dashboard"><i class="ri-dashboard-line"></i> <span>Dashboard</span></a></li>
            <li><a href="events.html" class="menu-item" data-page="events"><i class="ri-calendar-event-line"></i> <span>Events</span></a></li>
            <li><a href="categories.html" class="menu-item" data-page="categories"><i class="ri-function-line"></i> <span>Categories</span></a></li>
            <li><a href="users.html" class="menu-item" data-page="users"><i class="ri-group-line"></i> <span>Users</span></a></li>
            <li><a href="bookings.html" class="menu-item" data-page="bookings"><i class="ri-ticket-2-line"></i> <span>Bookings</span></a></li>
            <li><a href="tickets.html" class="menu-item" data-page="tickets"><i class="ri-qr-code-line"></i> <span>Tickets</span></a></li>
            <li><a href="reviews.html" class="menu-item" data-page="reviews"><i class="ri-star-line"></i> <span>Reviews</span></a></li>
            <li><a href="notifications.html" class="menu-item" data-page="notifications"><i class="ri-notification-3-line"></i> <span>Notifications</span></a></li>
            <li><a href="reports.html" class="menu-item" data-page="reports"><i class="ri-bar-chart-box-line"></i> <span>Reports</span></a></li>
            <li><a href="settings.html" class="menu-item" data-page="settings"><i class="ri-settings-3-line"></i> <span>Settings</span></a></li>
        </ul>
    </div>
    <div class="sidebar-footer">
        <ul class="menu-list">
            <li><a href="profile.html" class="menu-item" data-page="profile"><i class="ri-user-settings-line"></i> <span>Profile</span></a></li>
            <li><a href="#" class="menu-item logout-btn"><i class="ri-logout-box-r-line"></i> <span>Logout</span></a></li>
        </ul>
    </div>
</aside>
`;

const headerHTML = `
<header class="admin-header" id="header">
    <div class="header-left">
        <button id="sidebar-toggle" class="sidebar-toggle"><i class="ri-menu-line"></i></button>
        <h2 class="page-title" id="page-title">Dashboard</h2>
    </div>
    <div class="header-right">
        <div class="header-search">
            <i class="ri-search-line"></i>
            <input type="text" placeholder="Search...">
        </div>
        <button class="header-icon-btn"><i class="ri-notification-3-line"></i><span class="badge">3</span></button>
        <div class="header-profile">
            <img src="" alt="Admin" id="header-avatar" class="avatar">
            <div class="profile-info">
                <span class="profile-name" id="header-name">Admin</span>
                <span class="profile-role">Administrator</span>
            </div>
        </div>
    </div>
</header>
`;

function initializeAdminLayout() {
    // Check Theme
    const theme = localStorage.getItem('eventify_theme') || 'light';
    if(theme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    const layoutContainer = document.getElementById('admin-layout');
    if (!layoutContainer) return;

    // Inject Layout
    layoutContainer.innerHTML = `
        ${sidebarHTML}
        <div class="admin-main">
            ${headerHTML}
            <main class="admin-content" id="admin-content">
                <!-- Page content will be injected here by specific page scripts -->
            </main>
        </div>
    `;

    // Setup Layout Interactions
    setupSidebar();
    loadProfileHeader();
    setActiveMenu();
}

function setupSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const main = document.querySelector('.admin-main');
    
    // Load state
    const isCollapsed = localStorage.getItem('eventify_sidebar_collapsed') === 'true';
    if (isCollapsed) {
        sidebar.classList.add('collapsed');
        main.classList.add('expanded');
    }

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        main.classList.toggle('expanded');
        localStorage.setItem('eventify_sidebar_collapsed', sidebar.classList.contains('collapsed'));
    });
}

function loadProfileHeader() {
    const profile = safeGet(STORAGE_KEYS.ADMIN_PROFILE);
    if (profile) {
        document.getElementById('header-name').textContent = profile.name;
        document.getElementById('header-avatar').src = profile.avatar;
    }
}

function setActiveMenu() {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    const pageName = currentPage || 'dashboard'; // fallback
    
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.getAttribute('data-page') === pageName) {
            item.classList.add('active');
            
            // Set Page Title
            const titleSpan = item.querySelector('span').textContent;
            document.getElementById('page-title').textContent = titleSpan;
        }
    });
}
