document.addEventListener('DOMContentLoaded', () => {
    initializeAdminLayout();
    
    // Inject Page Content
    const content = document.getElementById('admin-content');
    if (!content) return;
    
    content.innerHTML = `
        <div class="controls-bar">
            <div class="filters">
                <div class="form-group" style="margin-bottom: 0;">
                    <div class="header-search" style="background-color: var(--bg-card); border: 1px solid var(--border);">
                        <i class="ri-search-line"></i>
                        <input type="text" id="search-events" placeholder="Search events...">
                    </div>
                </div>
                <select id="filter-category" class="form-control" style="width: auto;">
                    <option value="">All Categories</option>
                </select>
                <select id="filter-status" class="form-control" style="width: auto;">
                    <option value="">All Statuses</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            </div>
            <button class="btn btn-primary" onclick="openAddEventModal()">
                <i class="ri-add-line"></i> Add Event
            </button>
        </div>
        
        <div class="admin-table-container">
            <div class="table-responsive">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Event</th>
                            <th>Category</th>
                            <th>Date & Time</th>
                            <th>Price</th>
                            <th>Availability</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="events-table-body">
                        <!-- Injected via JS -->
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // Initialize Page
    loadCategoryDropdowns();
    renderEventsTable();
    setupEventListeners();
});

// State
let eventIdToDelete = null;

// ==========================================
// RENDER & LOAD
// ==========================================

function loadCategoryDropdowns() {
    const categories = safeGet(STORAGE_KEYS.CATEGORIES);
    const filterDropdown = document.getElementById('filter-category');
    const formDropdown = document.getElementById('event-category');
    
    if(!filterDropdown || !formDropdown) return;

    let options = '';
    categories.forEach(c => {
        options += `<option value="${c.id}">${c.name}</option>`;
    });

    filterDropdown.innerHTML = '<option value="">All Categories</option>' + options;
    formDropdown.innerHTML = '<option value="">Select Category</option>' + options;
}

function renderEventsTable() {
    const tbody = document.getElementById('events-table-body');
    if(!tbody) return;

    let events = safeGet(STORAGE_KEYS.EVENTS);
    
    // Apply Filters
    const searchQuery = document.getElementById('search-events').value.toLowerCase();
    const filterCategory = document.getElementById('filter-category').value;
    const filterStatus = document.getElementById('filter-status').value;
    
    events = events.filter(e => {
        const matchSearch = e.name.toLowerCase().includes(searchQuery) || e.venue.toLowerCase().includes(searchQuery);
        const matchCat = filterCategory ? e.categoryId.toString() === filterCategory : true;
        const matchStatus = filterStatus ? e.status === filterStatus : true;
        return matchSearch && matchCat && matchStatus;
    });

    if (events.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center" style="padding: 3rem;">
                    <i class="ri-calendar-event-line" style="font-size: 3rem; color: var(--text-muted); display: block; margin-bottom: 1rem;"></i>
                    <p>No events found matching your criteria.</p>
                </td>
            </tr>
        `;
        return;
    }
    
    // Sort by newest basically (highest ID first assuming auto-increment)
    events.sort((a,b) => b.id - a.id);

    tbody.innerHTML = events.map(e => {
        const defaultImg = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800";
        const img = e.image || defaultImg;
        
        return `
            <tr>
                <td>
                    <div style="display:flex; align-items:center; gap: 1rem;">
                        <img src="${img}" class="event-thumbnail" alt="${e.name}">
                        <div>
                            <div style="font-weight:600; color:var(--dark);">${e.name}</div>
                            <div style="font-size:0.75rem; color:var(--text-muted);"><i class="ri-map-pin-line"></i> ${e.venue}</div>
                        </div>
                    </div>
                </td>
                <td>${e.category}</td>
                <td>
                    <div>${formatDate(e.date)}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${e.startTime} - ${e.endTime}</div>
                </td>
                <td style="font-weight:600;">${formatCurrency(e.ticketPrice)}</td>
                <td>
                    <div>${e.availableSeats} / ${e.totalSeats}</div>
                    <div style="width: 100%; background: var(--border); height: 4px; border-radius: 2px; margin-top: 4px;">
                        <div style="width: ${(e.availableSeats/e.totalSeats)*100}%; background: ${e.availableSeats < 50 ? 'var(--danger)' : 'var(--success)'}; height: 100%; border-radius: 2px;"></div>
                    </div>
                </td>
                <td><span class="badge ${e.status.toLowerCase()}">${e.status}</span></td>
                <td>
                    <div class="action-btns">
                        <button class="btn-icon edit" onclick="openEditEventModal(${e.id})" title="Edit"><i class="ri-pencil-line"></i></button>
                        <button class="btn-icon delete" onclick="confirmDeleteEvent(${e.id})" title="Delete"><i class="ri-delete-bin-line"></i></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// EVENT LISTENERS
// ==========================================

function setupEventListeners() {
    // Filters
    document.getElementById('search-events').addEventListener('input', renderEventsTable);
    document.getElementById('filter-category').addEventListener('change', renderEventsTable);
    document.getElementById('filter-status').addEventListener('change', renderEventsTable);
    
    // Form Submit
    document.getElementById('event-form').addEventListener('submit', handleEventSubmit);
    
    // Total Seats to Available Seats sync on Add
    document.getElementById('event-total-seats').addEventListener('input', function() {
        const id = document.getElementById('event-id').value;
        if(!id) { // Only auto-fill if adding new
            document.getElementById('event-avail-seats').value = this.value;
        }
    });
}

// ==========================================
// MODAL LOGIC
// ==========================================

function openAddEventModal() {
    document.getElementById('event-form').reset();
    document.getElementById('event-id').value = '';
    document.getElementById('modal-title-text').textContent = 'Add New Event';
    document.getElementById('save-event-btn').textContent = 'Create Event';
    
    document.getElementById('event-modal').classList.add('active');
}

window.closeEventModal = function() {
    document.getElementById('event-modal').classList.remove('active');
}

window.openEditEventModal = function(id) {
    const events = safeGet(STORAGE_KEYS.EVENTS);
    const event = events.find(e => e.id === id);
    if(!event) return;
    
    document.getElementById('event-id').value = event.id;
    document.getElementById('event-name').value = event.name;
    document.getElementById('event-category').value = event.categoryId;
    document.getElementById('event-status').value = event.status;
    document.getElementById('event-image').value = event.image;
    document.getElementById('event-desc').value = event.description;
    document.getElementById('event-date').value = event.date;
    document.getElementById('event-start-time').value = event.startTime;
    document.getElementById('event-end-time').value = event.endTime;
    document.getElementById('event-venue').value = event.venue;
    document.getElementById('event-address').value = event.address;
    document.getElementById('event-price').value = event.ticketPrice;
    document.getElementById('event-total-seats').value = event.totalSeats;
    document.getElementById('event-avail-seats').value = event.availableSeats;
    
    document.getElementById('modal-title-text').textContent = 'Edit Event';
    document.getElementById('save-event-btn').textContent = 'Update Event';
    
    document.getElementById('event-modal').classList.add('active');
}

function handleEventSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('event-id').value;
    const categorySelect = document.getElementById('event-category');
    
    const totalSeats = parseInt(document.getElementById('event-total-seats').value);
    const availSeats = parseInt(document.getElementById('event-avail-seats').value);
    
    if (availSeats > totalSeats) {
        showToast('Available seats cannot exceed total seats', 'error');
        return;
    }
    
    const eventData = {
        id: id ? parseInt(id) : generateId(),
        name: document.getElementById('event-name').value,
        categoryId: parseInt(categorySelect.value),
        category: categorySelect.options[categorySelect.selectedIndex].text,
        status: document.getElementById('event-status').value,
        image: document.getElementById('event-image').value,
        description: document.getElementById('event-desc').value,
        date: document.getElementById('event-date').value,
        startTime: document.getElementById('event-start-time').value,
        endTime: document.getElementById('event-end-time').value,
        venue: document.getElementById('event-venue').value,
        address: document.getElementById('event-address').value,
        ticketPrice: parseFloat(document.getElementById('event-price').value),
        totalSeats: totalSeats,
        availableSeats: availSeats,
        featured: false // Default to false
    };
    
    let events = safeGet(STORAGE_KEYS.EVENTS);
    
    // Simulate Loading State
    const btn = document.getElementById('save-event-btn');
    const originalText = btn.textContent;
    btn.textContent = 'Saving...';
    btn.disabled = true;
    
    setTimeout(() => {
        if(id) {
            // Update
            const index = events.findIndex(e => e.id === parseInt(id));
            if(index !== -1) {
                // Keep featured flag if it exists
                eventData.featured = events[index].featured;
                events[index] = eventData;
                safeSet(STORAGE_KEYS.EVENTS, events);
                showToast('Event updated successfully');
            }
        } else {
            // Add
            events.push(eventData);
            safeSet(STORAGE_KEYS.EVENTS, events);
            
            // Also update Categories count
            updateCategoryCount(eventData.categoryId, 1);
            showToast('Event created successfully');
        }
        
        btn.textContent = originalText;
        btn.disabled = false;
        closeEventModal();
        renderEventsTable();
    }, 500); // Small artificial delay
}

// ==========================================
// DELETE LOGIC
// ==========================================

window.confirmDeleteEvent = function(id) {
    eventIdToDelete = id;
    
    // Check if bookings exist for this event
    const bookings = safeGet(STORAGE_KEYS.BOOKINGS);
    const eventBookings = bookings.filter(b => b.eventId === id && (b.bookingStatus === 'Confirmed' || b.bookingStatus === 'Completed'));
    
    const warningEl = document.getElementById('delete-warning');
    if (eventBookings.length > 0) {
        warningEl.innerHTML = `<strong>Warning:</strong> There are ${eventBookings.length} confirmed/completed bookings for this event. Deleting it may cause issues with reports. Consider changing the status to Cancelled instead.`;
        warningEl.style.color = "var(--warning)";
    } else {
        warningEl.innerHTML = "";
    }
    
    document.getElementById('delete-modal').classList.add('active');
}

window.closeDeleteModal = function() {
    document.getElementById('delete-modal').classList.remove('active');
    eventIdToDelete = null;
}

document.getElementById('confirm-delete-btn').addEventListener('click', () => {
    if(!eventIdToDelete) return;
    
    let events = safeGet(STORAGE_KEYS.EVENTS);
    const event = events.find(e => e.id === eventIdToDelete);
    
    if(event) {
        events = events.filter(e => e.id !== eventIdToDelete);
        safeSet(STORAGE_KEYS.EVENTS, events);
        
        // Update category count
        updateCategoryCount(event.categoryId, -1);
        
        showToast('Event deleted successfully');
        closeDeleteModal();
        renderEventsTable();
    }
});

function updateCategoryCount(catId, change) {
    let cats = safeGet(STORAGE_KEYS.CATEGORIES);
    const idx = cats.findIndex(c => c.id === catId);
    if(idx !== -1) {
        cats[idx].eventCount = Math.max(0, cats[idx].eventCount + change);
        safeSet(STORAGE_KEYS.CATEGORIES, cats);
    }
}
