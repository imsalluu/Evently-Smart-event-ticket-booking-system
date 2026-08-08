/**
 * Admin Data Manager
 * Handles LocalStorage data seeding and CRUD operations
 */

const STORAGE_KEYS = {
    EVENTS: 'eventify_events',
    USERS: 'eventify_users',
    CATEGORIES: 'eventify_categories',
    BOOKINGS: 'eventify_bookings',
    TICKETS: 'eventify_tickets',
    REVIEWS: 'eventify_reviews',
    NOTIFICATIONS: 'eventify_notifications',
    SETTINGS: 'eventify_settings',
    ADMIN_PROFILE: 'eventify_admin_profile'
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function safeGet(key, defaultValue = []) {
    const data = localStorage.getItem(key);
    try {
        return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
        console.error(`Error parsing LocalStorage key: ${key}`, e);
        return defaultValue;
    }
}

function safeSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.error(`Error saving to LocalStorage key: ${key}`, e);
        return false;
    }
}

function generateId() {
    return Math.floor(Math.random() * 1000000);
}

function formatCurrency(amount) {
    return `৳${amount.toLocaleString('en-IN')}`;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'ri-checkbox-circle-fill' : 
                 type === 'error' ? 'ri-error-warning-fill' : 
                 type === 'warning' ? 'ri-alert-fill' : 'ri-information-fill';
                 
    toast.innerHTML = `
        <i class="${icon}"></i>
        <span class="toast-message">${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==========================================
// INITIAL DATA SEEDING
// ==========================================

function initializeDemoData() {
    // Only seed if settings don't exist (first run)
    if (localStorage.getItem(STORAGE_KEYS.SETTINGS) === null) {
        console.log("Initializing Demo Data...");
        
        seedCategories();
        seedUsers();
        seedEvents();
        seedBookingsAndTickets();
        seedReviews();
        seedNotifications();
        seedSettingsAndProfile();
        
        console.log("Demo Data Initialized Successfully.");
    }
}

function seedCategories() {
    const categories = [
        { id: 1, name: "Technology", icon: "ri-macbook-line", eventCount: 2, status: "Active" },
        { id: 2, name: "Music", icon: "ri-music-2-line", eventCount: 1, status: "Active" },
        { id: 3, name: "Business", icon: "ri-briefcase-line", eventCount: 1, status: "Active" },
        { id: 4, name: "Sports", icon: "ri-basketball-line", eventCount: 1, status: "Active" },
        { id: 5, name: "Arts & Culture", icon: "ri-palette-line", eventCount: 1, status: "Active" },
        { id: 6, name: "Education", icon: "ri-book-open-line", eventCount: 0, status: "Active" }
    ];
    safeSet(STORAGE_KEYS.CATEGORIES, categories);
}

function seedUsers() {
    const users = [
        { id: 101, name: "Rahim Uddin", email: "rahim@example.com", phone: "01711000001", avatar: "https://i.pravatar.cc/150?u=101", joinedDate: "2026-01-15", status: "Active", totalBookings: 3 },
        { id: 102, name: "Sadia Islam", email: "sadia@example.com", phone: "01822000002", avatar: "https://i.pravatar.cc/150?u=102", joinedDate: "2026-02-10", status: "Active", totalBookings: 1 },
        { id: 103, name: "Kamrul Hasan", email: "kamrul@example.com", phone: "01933000003", avatar: "https://i.pravatar.cc/150?u=103", joinedDate: "2026-03-05", status: "Blocked", totalBookings: 0 },
        { id: 104, name: "Nusrat Jahan", email: "nusrat@example.com", phone: "01644000004", avatar: "https://i.pravatar.cc/150?u=104", joinedDate: "2026-04-20", status: "Active", totalBookings: 2 },
        { id: 105, name: "Faisal Ahmed", email: "faisal@example.com", phone: "01555000005", avatar: "https://i.pravatar.cc/150?u=105", joinedDate: "2026-05-12", status: "Active", totalBookings: 4 },
        { id: 106, name: "Sumaiya Akter", email: "sumaiya@example.com", phone: "01766000006", avatar: "https://i.pravatar.cc/150?u=106", joinedDate: "2026-06-01", status: "Active", totalBookings: 1 },
        { id: 107, name: "Tariqul Islam", email: "tariq@example.com", phone: "01877000007", avatar: "https://i.pravatar.cc/150?u=107", joinedDate: "2026-07-15", status: "Active", totalBookings: 2 },
        { id: 108, name: "Mehreen Khan", email: "mehreen@example.com", phone: "01988000008", avatar: "https://i.pravatar.cc/150?u=108", joinedDate: "2026-08-01", status: "Active", totalBookings: 0 }
    ];
    safeSet(STORAGE_KEYS.USERS, users);
}

function seedEvents() {
    const events = [
        { id: 1, name: "Tech Innovation Summit", categoryId: 1, category: "Technology", description: "The biggest technology summit in Bangladesh.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800", date: "2026-09-15", startTime: "09:00", endTime: "18:00", venue: "BICC", address: "Sher-e-Bangla Nagar, Dhaka", ticketPrice: 1500, totalSeats: 500, availableSeats: 420, status: "Upcoming", featured: true },
        { id: 2, name: "Summer Music Festival", categoryId: 2, category: "Music", description: "Open air concert featuring top bands.", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800", date: "2026-08-20", startTime: "16:00", endTime: "23:00", venue: "Army Stadium", address: "Banani, Dhaka", ticketPrice: 1000, totalSeats: 2000, availableSeats: 150, status: "Ongoing", featured: true },
        { id: 3, name: "Startup & Business Expo", categoryId: 3, category: "Business", description: "Connect with investors and startups.", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?w=800", date: "2026-10-05", startTime: "10:00", endTime: "17:00", venue: "ICCB", address: "Bashundhara, Dhaka", ticketPrice: 500, totalSeats: 1000, availableSeats: 800, status: "Upcoming", featured: false },
        { id: 4, name: "University Sports Carnival", categoryId: 4, category: "Sports", description: "Inter-university sports competition.", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800", date: "2026-11-12", startTime: "08:00", endTime: "20:00", venue: "DU Ground", address: "Dhaka University", ticketPrice: 200, totalSeats: 5000, availableSeats: 4500, status: "Upcoming", featured: false },
        { id: 5, name: "Creative Design Workshop", categoryId: 5, category: "Arts & Culture", description: "Learn UI/UX from industry experts.", image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800", date: "2026-08-25", startTime: "14:00", endTime: "18:00", venue: "EMK Center", address: "Dhanmondi, Dhaka", ticketPrice: 800, totalSeats: 50, availableSeats: 10, status: "Upcoming", featured: false },
        { id: 6, name: "AI Developers Conference", categoryId: 1, category: "Technology", description: "Deep dive into Artificial Intelligence.", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800", date: "2026-07-10", startTime: "10:00", endTime: "16:00", venue: "Radisson Blu", address: "Airport Road, Dhaka", ticketPrice: 2000, totalSeats: 300, availableSeats: 0, status: "Completed", featured: false }
    ];
    safeSet(STORAGE_KEYS.EVENTS, events);
}

function seedBookingsAndTickets() {
    const bookings = [];
    const tickets = [];
    
    // Some sample data logic to generate 15 bookings
    let bookingIdCounter = 5001;
    let ticketIdCounter = 10001;
    
    const sampleBookings = [
        { u: 101, e: 1, q: 2, s: "Confirmed", p: "Paid" },
        { u: 102, e: 1, q: 1, s: "Confirmed", p: "Paid" },
        { u: 104, e: 2, q: 4, s: "Confirmed", p: "Paid" },
        { u: 105, e: 2, q: 2, s: "Cancelled", p: "Refunded" },
        { u: 106, e: 3, q: 1, s: "Pending", p: "Pending" },
        { u: 107, e: 4, q: 5, s: "Confirmed", p: "Paid" },
        { u: 101, e: 5, q: 1, s: "Confirmed", p: "Paid" },
        { u: 104, e: 6, q: 2, s: "Completed", p: "Paid" },
        { u: 105, e: 6, q: 1, s: "Completed", p: "Paid" },
        { u: 107, e: 1, q: 3, s: "Confirmed", p: "Paid" }
    ];
    
    const events = safeGet(STORAGE_KEYS.EVENTS);
    
    sampleBookings.forEach(sb => {
        const event = events.find(e => e.id === sb.e);
        const amount = event.ticketPrice * sb.q;
        
        // Add Booking
        bookings.push({
            id: bookingIdCounter,
            userId: sb.u,
            eventId: sb.e,
            bookingDate: "2026-08-01T10:30:00Z",
            quantity: sb.q,
            ticketType: "Regular",
            amount: amount,
            paymentStatus: sb.p,
            bookingStatus: sb.s
        });
        
        // Add Tickets for Confirmed/Completed bookings
        if (sb.s === "Confirmed" || sb.s === "Completed") {
            for (let i = 0; i < sb.q; i++) {
                tickets.push({
                    id: `EVT-${ticketIdCounter}`,
                    bookingId: bookingIdCounter,
                    userId: sb.u,
                    eventId: sb.e,
                    ticketType: "Regular",
                    status: sb.s === "Completed" ? "Used" : "Valid",
                    issueDate: "2026-08-01T10:35:00Z"
                });
                ticketIdCounter++;
            }
        }
        bookingIdCounter++;
    });
    
    safeSet(STORAGE_KEYS.BOOKINGS, bookings);
    safeSet(STORAGE_KEYS.TICKETS, tickets);
}

function seedReviews() {
    const reviews = [
        { id: 1, userId: 104, eventId: 6, rating: 5, review: "Amazing conference! Learned a lot about AI.", date: "2026-07-12", status: "Published" },
        { id: 2, userId: 105, eventId: 6, rating: 4, review: "Great speakers, but food was okay.", date: "2026-07-13", status: "Published" },
        { id: 3, userId: 101, eventId: 6, rating: 1, review: "Inappropriate spam comment", date: "2026-07-14", status: "Hidden" }
    ];
    safeSet(STORAGE_KEYS.REVIEWS, reviews);
}

function seedNotifications() {
    const notifications = [
        { id: 1, title: "System Maintenance", message: "Server will be down for maintenance.", type: "System", audience: "All Users", date: "2026-08-07", status: "Sent" },
        { id: 2, title: "New Event Added", message: "Check out the new Music Festival!", type: "Event", audience: "All Users", date: "2026-08-05", status: "Sent" }
    ];
    safeSet(STORAGE_KEYS.NOTIFICATIONS, notifications);
}

function seedSettingsAndProfile() {
    const settings = {
        platformName: "Eventify",
        contactEmail: "support@eventify.com",
        phone: "+880 1711 000000",
        address: "Dhaka, Bangladesh",
        allowBooking: true,
        allowCancellation: true,
        maxTickets: 10,
        emailNotifications: true,
        theme: "light"
    };
    safeSet(STORAGE_KEYS.SETTINGS, settings);
    
    const profile = {
        name: "Super Admin",
        email: "admin@eventify.com",
        phone: "01700000000",
        role: "Administrator",
        avatar: "https://ui-avatars.com/api/?name=Admin&background=6C5CE7&color=fff"
    };
    safeSet(STORAGE_KEYS.ADMIN_PROFILE, profile);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeDemoData);
