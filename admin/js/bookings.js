document.addEventListener('DOMContentLoaded', () => {
    initializeAdminLayout();
    
    const content = document.getElementById('admin-content');
    if(!content) return;
    
    content.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
            <div class="header-search" style="background-color: var(--bg-card); border: 1px solid var(--border);">
                <i class="ri-search-line"></i>
                <input type="text" id="search-bookings" placeholder="Search by ID or User...">
            </div>
            <select id="filter-status" class="form-control" style="width: auto;">
                <option value="">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Completed">Completed</option>
            </select>
        </div>
        
        <div class="admin-table-container">
            <div class="table-responsive">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>User & Event</th>
                            <th>Date</th>
                            <th>Tickets</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="bookings-table-body"></tbody>
                </table>
            </div>
        </div>
    `;
    
    renderBookingsTable();
    document.getElementById('search-bookings').addEventListener('input', renderBookingsTable);
    document.getElementById('filter-status').addEventListener('change', renderBookingsTable);
});

function renderBookingsTable() {
    const tbody = document.getElementById('bookings-table-body');
    let bookings = safeGet(STORAGE_KEYS.BOOKINGS);
    const users = safeGet(STORAGE_KEYS.USERS);
    const events = safeGet(STORAGE_KEYS.EVENTS);
    
    const search = document.getElementById('search-bookings').value.toLowerCase();
    const status = document.getElementById('filter-status').value;
    
    // Enrich and sort
    const enriched = bookings.map(b => {
        const user = users.find(u => u.id === b.userId) || { name: 'Unknown' };
        const event = events.find(e => e.id === b.eventId) || { name: 'Unknown Event' };
        return { ...b, userName: user.name, eventName: event.name };
    }).sort((a,b) => b.id - a.id);
    
    const filtered = enriched.filter(b => {
        const matchSearch = b.id.toString().includes(search) || b.userName.toLowerCase().includes(search);
        const matchStatus = status ? b.bookingStatus === status : true;
        return matchSearch && matchStatus;
    });
    
    if(filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No bookings found.</td></tr>';
        return;
    }
    
    tbody.innerHTML = filtered.map(b => `
        <tr>
            <td style="font-weight:600;">#${b.id}</td>
            <td>
                <div style="font-weight:600; color:var(--dark);">${b.userName}</div>
                <div style="font-size:0.75rem; color:var(--text-muted);">${b.eventName}</div>
            </td>
            <td>${formatDate(b.bookingDate)}</td>
            <td>${b.quantity} x ${b.ticketType}</td>
            <td style="font-weight:600;">${formatCurrency(b.amount)}</td>
            <td>
                <span class="badge ${b.bookingStatus.toLowerCase()}">${b.bookingStatus}</span>
            </td>
            <td>
                <select class="form-control" style="width:130px; padding:0.25rem 0.5rem; font-size:0.75rem;" onchange="updateBookingStatus(${b.id}, this.value, '${b.bookingStatus}', ${b.eventId}, ${b.quantity})">
                    <option value="" disabled selected>Change Status</option>
                    <option value="Confirmed" ${b.bookingStatus === 'Confirmed' ? 'disabled' : ''}>Confirm</option>
                    <option value="Cancelled" ${b.bookingStatus === 'Cancelled' ? 'disabled' : ''}>Cancel</option>
                    <option value="Completed" ${b.bookingStatus === 'Completed' ? 'disabled' : ''}>Complete</option>
                </select>
            </td>
        </tr>
    `).join('');
}

window.updateBookingStatus = function(bookingId, newStatus, oldStatus, eventId, qty) {
    if(!newStatus) return;
    
    let bookings = safeGet(STORAGE_KEYS.BOOKINGS);
    let events = safeGet(STORAGE_KEYS.EVENTS);
    
    const index = bookings.findIndex(b => b.id === bookingId);
    if(index === -1) return;
    
    const eventIndex = events.findIndex(e => e.id === eventId);
    
    // Status Logic regarding seats
    if(eventIndex !== -1) {
        // If it was cancelled, and now it's confirmed, we need to take seats again
        if(oldStatus === 'Cancelled' && (newStatus === 'Confirmed' || newStatus === 'Completed')) {
            if (events[eventIndex].availableSeats < qty) {
                showToast('Not enough available seats to confirm this booking.', 'error');
                renderBookingsTable(); // reset dropdown
                return;
            }
            events[eventIndex].availableSeats -= qty;
        }
        // If it was confirmed/completed/pending, and now it's cancelled, return seats
        else if(oldStatus !== 'Cancelled' && newStatus === 'Cancelled') {
            events[eventIndex].availableSeats += qty;
        }
    }
    
    // If completing, ensure payment is marked paid (for demo purposes)
    if(newStatus === 'Completed') {
        bookings[index].paymentStatus = 'Paid';
    } else if (newStatus === 'Cancelled') {
        bookings[index].paymentStatus = 'Refunded';
    } else if (newStatus === 'Confirmed') {
        bookings[index].paymentStatus = 'Paid';
    }
    
    bookings[index].bookingStatus = newStatus;
    
    safeSet(STORAGE_KEYS.BOOKINGS, bookings);
    safeSet(STORAGE_KEYS.EVENTS, events); // Save updated seats
    
    showToast(`Booking marked as ${newStatus}`);
    renderBookingsTable();
}
