document.addEventListener('DOMContentLoaded', () => {
    initializeAdminLayout();
    
    const content = document.getElementById('admin-content');
    if(!content) return;
    
    content.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1.5rem;">
            <div class="header-search" style="background-color: var(--bg-card); border: 1px solid var(--border);">
                <i class="ri-search-line"></i>
                <input type="text" id="search-tickets" placeholder="Search Ticket ID...">
            </div>
        </div>
        
        <div class="admin-table-container">
            <div class="table-responsive">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Ticket ID</th>
                            <th>Event</th>
                            <th>User</th>
                            <th>Issue Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="tickets-table-body"></tbody>
                </table>
            </div>
        </div>
    `;
    
    renderTicketsTable();
    document.getElementById('search-tickets').addEventListener('input', renderTicketsTable);
});

let qrCodeGenerator = null;

function renderTicketsTable() {
    const tbody = document.getElementById('tickets-table-body');
    let tickets = safeGet(STORAGE_KEYS.TICKETS);
    const events = safeGet(STORAGE_KEYS.EVENTS);
    const users = safeGet(STORAGE_KEYS.USERS);
    
    const search = document.getElementById('search-tickets').value.toLowerCase();
    
    const enriched = tickets.map(t => {
        const e = events.find(e => e.id === t.eventId) || { name: 'Unknown' };
        const u = users.find(u => u.id === t.userId) || { name: 'Unknown' };
        return { ...t, eventName: e.name, userName: u.name, eventDate: e.date, eventTime: e.startTime };
    });
    
    const filtered = enriched.filter(t => t.id.toLowerCase().includes(search));
    
    if(filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No tickets found.</td></tr>';
        return;
    }
    
    tbody.innerHTML = filtered.map(t => `
        <tr>
            <td style="font-family:monospace; font-weight:600;">${t.id}</td>
            <td>${t.eventName}</td>
            <td>${t.userName}</td>
            <td>${formatDate(t.issueDate)}</td>
            <td><span class="badge ${t.status.toLowerCase()}">${t.status}</span></td>
            <td>
                <button class="btn btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem;" onclick='openTicketModal(${JSON.stringify(t)})'>
                    <i class="ri-eye-line"></i> View
                </button>
                ${t.status === 'Valid' ? `<button class="btn btn-outline" style="padding:0.25rem 0.5rem; font-size:0.75rem; margin-left:0.5rem;" onclick="markTicketUsed('${t.id}')"><i class="ri-check-double-line"></i> Mark Used</button>` : ''}
            </td>
        </tr>
    `).join('');
}

window.openTicketModal = function(t) {
    document.getElementById('t-event-name').textContent = t.eventName;
    document.getElementById('t-date-time').textContent = `${formatDate(t.eventDate)} at ${t.eventTime}`;
    document.getElementById('t-user-name').textContent = t.userName;
    document.getElementById('t-type').textContent = t.ticketType;
    document.getElementById('t-id').textContent = t.id;
    
    const qrContainer = document.getElementById('t-qrcode');
    qrContainer.innerHTML = '';
    
    // Generate QR
    new QRCode(qrContainer, {
        text: JSON.stringify({ ticket: t.id, booking: t.bookingId }),
        width: 100,
        height: 100
    });
    
    document.getElementById('ticket-modal').classList.add('active');
}

window.closeTicketModal = function() {
    document.getElementById('ticket-modal').classList.remove('active');
}

window.markTicketUsed = function(id) {
    let tickets = safeGet(STORAGE_KEYS.TICKETS);
    const idx = tickets.findIndex(t => t.id === id);
    if(idx !== -1) {
        tickets[idx].status = 'Used';
        safeSet(STORAGE_KEYS.TICKETS, tickets);
        showToast('Ticket marked as used');
        renderTicketsTable();
    }
}
