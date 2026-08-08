/**
 * Admin Authentication Guard
 */

// Keys
const SESSION_KEY = 'eventify_admin_session';

// Setup Auth Guard
function checkAdminAuth() {
    const session = sessionStorage.getItem(SESSION_KEY);
    const currentPage = window.location.pathname.split('/').pop();
    
    if (!session && currentPage !== 'admin-login.html') {
        window.location.href = 'admin-login.html';
    } else if (session && currentPage === 'admin-login.html') {
        window.location.href = 'dashboard.html';
    }
}

function loginAdmin(email, password) {
    // Hardcoded frontend admin credentials
    if (email === 'admin@eventify.com' && password === 'admin123') {
        sessionStorage.setItem(SESSION_KEY, 'active_session_token');
        window.location.href = 'dashboard.html';
        return true;
    }
    return false;
}

function logoutAdmin() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = 'admin-login.html';
}

// Run guard immediately
checkAdminAuth();

// Attach logout event listeners if present in DOM
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtns = document.querySelectorAll('.logout-btn');
    logoutBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Could add confirmation modal here if needed
            logoutAdmin();
        });
    });
});
