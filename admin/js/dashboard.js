document.addEventListener('DOMContentLoaded', () => {
    // Inject global layout first
    initializeAdminLayout();
    
    // Inject Dashboard Content
    const content = document.getElementById('admin-content');
    if (!content) return;
    
    content.innerHTML = `
        <div class="dashboard-stats">
            <div class="stat-card">
                <div class="stat-icon users"><i class="ri-group-line"></i></div>
                <div class="stat-info">
                    <h3 id="stat-users">0</h3>
                    <p>Total Users</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon events"><i class="ri-calendar-event-line"></i></div>
                <div class="stat-info">
                    <h3 id="stat-events">0</h3>
                    <p>Total Events</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bookings"><i class="ri-ticket-2-line"></i></div>
                <div class="stat-info">
                    <h3 id="stat-bookings">0</h3>
                    <p>Total Bookings</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon revenue"><i class="ri-money-dollar-circle-line"></i></div>
                <div class="stat-info">
                    <h3 id="stat-revenue">৳0</h3>
                    <p>Total Revenue</p>
                </div>
            </div>
        </div>

        <div class="charts-grid">
            <div class="chart-card">
                <div class="chart-header">
                    <h3 class="chart-title">Revenue Overview</h3>
                    <select class="form-control" style="width: auto; padding: 0.25rem 0.5rem;">
                        <option>This Year</option>
                        <option>Last Year</option>
                    </select>
                </div>
                <div class="chart-container">
                    <canvas id="revenueChart"></canvas>
                </div>
            </div>
            
            <div class="chart-card">
                <div class="chart-header">
                    <h3 class="chart-title">Popular Events</h3>
                </div>
                <div id="popular-events-list">
                    <!-- Injected via JS -->
                </div>
            </div>
        </div>

        <div class="admin-table-container">
            <div class="table-header">
                <h3 class="chart-title">Recent Bookings</h3>
                <a href="bookings.html" class="btn btn-outline">View All</a>
            </div>
            <div class="table-responsive">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>User</th>
                            <th>Event</th>
                            <th>Tickets</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="recent-bookings-body">
                        <!-- Injected via JS -->
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // Load Data & Initialize Charts
    loadDashboardData();
});

function loadDashboardData() {
    const users = safeGet(STORAGE_KEYS.USERS);
    const events = safeGet(STORAGE_KEYS.EVENTS);
    const bookings = safeGet(STORAGE_KEYS.BOOKINGS);

    // Calculate Stats
    document.getElementById('stat-users').textContent = users.length.toLocaleString();
    document.getElementById('stat-events').textContent = events.length.toLocaleString();
    document.getElementById('stat-bookings').textContent = bookings.length.toLocaleString();
    
    // Revenue (only from Paid/Confirmed)
    const revenue = bookings
        .filter(b => b.paymentStatus === 'Paid')
        .reduce((sum, b) => sum + b.amount, 0);
    document.getElementById('stat-revenue').textContent = formatCurrency(revenue);

    renderRevenueChart(bookings);
    renderPopularEvents(events, bookings);
    renderRecentBookings(bookings, users, events);
}

function renderRevenueChart(bookings) {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    
    // Fake monthly distribution based on total revenue for demo purposes
    const paidBookings = bookings.filter(b => b.paymentStatus === 'Paid');
    const total = paidBookings.reduce((sum, b) => sum + b.amount, 0);
    
    // Distribute randomly across months to make chart look good
    const monthlyData = [
        total * 0.05, total * 0.08, total * 0.12, 
        total * 0.15, total * 0.20, total * 0.25, 
        total * 0.10, total * 0.05, 0, 0, 0, 0
    ];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Revenue (৳)',
                data: monthlyData,
                borderColor: '#6C5CE7',
                backgroundColor: 'rgba(108, 92, 231, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { borderDash: [5, 5] } },
                x: { grid: { display: false } }
            }
        }
    });
}

function renderPopularEvents(events, bookings) {
    // Calculate sales per event
    const eventSales = events.map(event => {
        const sold = bookings
            .filter(b => b.eventId === event.id && b.paymentStatus === 'Paid')
            .reduce((sum, b) => sum + b.quantity, 0);
        return { ...event, sold };
    }).sort((a, b) => b.sold - a.sold).slice(0, 5); // Top 5

    const container = document.getElementById('popular-events-list');
    
    if (eventSales.length === 0) {
        container.innerHTML = '<p class="text-muted text-center" style="padding: 2rem;">No sales data available.</p>';
        return;
    }

    container.innerHTML = eventSales.map(e => `
        <div class="top-event-item">
            <img src="${e.image}" class="top-event-img" alt="${e.name}">
            <div class="top-event-info">
                <h4>${e.name}</h4>
                <p>${e.sold} Tickets Sold</p>
            </div>
            <div class="top-event-revenue">
                ${formatCurrency(e.sold * e.ticketPrice)}
            </div>
        </div>
    `).join('');
}

function renderRecentBookings(bookings, users, events) {
    const tbody = document.getElementById('recent-bookings-body');
    
    // Sort by latest (we don't have real timestamps yet, so just reverse)
    const recent = [...bookings].reverse().slice(0, 8);

    if (recent.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No recent bookings found.</td></tr>';
        return;
    }

    tbody.innerHTML = recent.map(b => {
        const user = users.find(u => u.id === b.userId) || { name: 'Unknown' };
        const event = events.find(e => e.id === b.eventId) || { name: 'Deleted Event' };
        
        return `
            <tr>
                <td>#${b.id}</td>
                <td>
                    <div style="font-weight: 500; color: var(--dark);">${user.name}</div>
                </td>
                <td>${event.name}</td>
                <td>${b.quantity}</td>
                <td style="font-weight: 600;">${formatCurrency(b.amount)}</td>
                <td><span class="badge ${b.bookingStatus.toLowerCase()}">${b.bookingStatus}</span></td>
            </tr>
        `;
    }).join('');
}
