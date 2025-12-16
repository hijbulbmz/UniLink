/**
 * UniLink JavaScript Functions
 * Contains all frontend functionality for the UniLink platform
 */

// Get base path (context path) dynamically
const BASE_PATH = (function() {
    const path = window.location.pathname;
    // If path contains UniLink_Backend, use it
    if (path.includes('/UniLink_Backend/')) {
        return '/UniLink_Backend';
    }
    // Try to detect context path from URL structure
    // For pages in subdirectories, extract the context path
    const parts = path.split('/').filter(p => p);
    if (parts.length > 0) {
        // If we see 'pages', the context is likely before it
        const pagesIndex = parts.indexOf('pages');
        if (pagesIndex > 0) {
            return '/' + parts[0];
        }
        // Otherwise, check if first part looks like a context path
        const firstPart = parts[0];
        if (firstPart && firstPart !== 'index.html' && !firstPart.endsWith('.html')) {
            return '/' + firstPart;
        }
    }
    // Default: empty string for root deployment
    return '';
})();

// ==================== HOMEPAGE FUNCTIONS ====================

// Sample events data (can be replaced with API call if needed)
let allEvents = [
    { id: 1, name: "Resplandor 2026", city: "Guwahati", college: "NIT Silchar", category: "Cultural", description: "Annual cultural fest" },
    { id: 2, name: "Techflare", city: "Silchar", college: "NIT Silchar", category: "Technical", description: "Technical symposium" },
    { id: 3, name: "TechFest - NIT Silchar", city: "Silchar", college: "NIT Silchar", category: "Technical", description: "Premier tech festival" },
    { id: 4, name: "Hackathon December", city: "Guwahati", college: "IIT Guwahati", category: "Technical", description: "Coding competition" },
    { id: 5, name: "Sports Fest 2026", city: "Jorhat", college: "Jorhat Engineering College", category: "Sports", description: "Inter-college sports meet" },
    { id: 6, name: "Workshop on AI", city: "Guwahati", college: "Gauhati University", category: "Workshop", description: "AI and Machine Learning workshop" }
];

/**
 * 1. searchEvents() - Initializes search functionality and loads events
 */
function searchEvents() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    
    if (!searchInput) return;

    // Load all events on page load
    displayEvents(allEvents);

    // Search on button click
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }

    // Search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Real-time search as user types (optional - can be removed if too aggressive)
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.trim();
        if (searchTerm.length === 0) {
            displayEvents(allEvents);
            updateSearchResults(allEvents.length);
        } else if (searchTerm.length >= 2) {
            performSearch();
        }
    });
}

/**
 * Perform search based on current input value
 */
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayEvents(allEvents);
        updateSearchResults(allEvents.length);
        return;
    }

    // Filter events by name, city, college, or category
    const filteredEvents = allEvents.filter(event => {
        const nameMatch = event.name.toLowerCase().includes(searchTerm);
        const cityMatch = event.city && event.city.toLowerCase().includes(searchTerm);
        const collegeMatch = event.college && event.college.toLowerCase().includes(searchTerm);
        const categoryMatch = event.category && event.category.toLowerCase().includes(searchTerm);
        const descMatch = event.description && event.description.toLowerCase().includes(searchTerm);
        
        return nameMatch || cityMatch || collegeMatch || categoryMatch || descMatch;
    });

    displayEvents(filteredEvents);
    updateSearchResults(filteredEvents.length, searchTerm);
}

/**
 * Display events in the events container
 */
function displayEvents(events) {
    const container = document.getElementById('eventsContainer');
    if (!container) return;

    if (events.length === 0) {
        container.innerHTML = '<div class="slide" style="text-align: center; padding: 40px;"><p>No events found</p></div>';
        return;
    }

    container.innerHTML = events.map(event => `
        <div class="slide">
            <img src="assets/media/img.png" alt="${event.name}">
            <p><strong>${event.name}</strong></p>
            ${event.college ? `<p style="font-size: 0.9em; color: #666;">${event.college}</p>` : ''}
            ${event.city ? `<p style="font-size: 0.85em; color: #888;">📍 ${event.city}</p>` : ''}
        </div>
    `).join('');

    // Reset carousel to first slide
    if (container.dataset) {
        container.dataset.currentIndex = '0';
    }
}

/**
 * Update search results message
 */
function updateSearchResults(count, searchTerm = '') {
    const resultsDiv = document.getElementById('searchResults');
    if (!resultsDiv) return;

    if (searchTerm === '') {
        resultsDiv.textContent = `Showing ${count} upcoming events`;
    } else {
        resultsDiv.textContent = `Found ${count} event${count !== 1 ? 's' : ''} matching "${searchTerm}"`;
    }
}

/**
 * 2. slideNext() - Moves carousel to next slide
 */
function slideNext() {
    const slides = document.querySelector('.slides');
    if (!slides) return;
    
    const totalSlides = slides.children.length;
    const currentIndex = parseInt(slides.dataset.currentIndex || '0');
    const nextIndex = (currentIndex + 1) % totalSlides;
    
    slides.dataset.currentIndex = nextIndex;
    slides.style.transform = `translateX(${-nextIndex * 100}%)`;
}

/**
 * 3. slidePrev() - Moves carousel to previous slide
 */
function slidePrev() {
    const slides = document.querySelector('.slides');
    if (!slides) return;
    
    const totalSlides = slides.children.length;
    const currentIndex = parseInt(slides.dataset.currentIndex || '0');
    const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    
    slides.dataset.currentIndex = prevIndex;
    slides.style.transform = `translateX(${-prevIndex * 100}%)`;
}

/**
 * 4. navigateToSignup(role) - Redirects user to signup.html with role preselected
 * @param {string} role - 'organizer' or 'sponsor'
 */
function navigateToSignup(role) {
    const base = BASE_PATH || '';
    if (role === 'organizer' || role === 'sponsor') {
        window.location.href = `${base}/signup.html?role=${role}`;
    } else {
        window.location.href = `${base}/signup.html`;
    }
}

/**
 * 5. loadAchievements() - Fetches achievements from backend using AJAX
 */
function loadAchievements() {
    fetch(`${BASE_PATH}/AchievementsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch achievements');
            return response.json();
        })
        .then(data => {
            const statsContainer = document.querySelector('.stats-container');
            if (statsContainer && data) {
                const stats = statsContainer.querySelectorAll('.stat');
                if (stats.length >= 4) {
                    stats[0].querySelector('h4').textContent = (data.eventsSponsored || 0) + '+';
                    stats[1].querySelector('h4').textContent = (data.activeSponsors || 0) + '+';
                    stats[2].querySelector('h4').textContent = (data.collegesConnected || 0) + '+';
                    stats[3].querySelector('h4').textContent = (data.successfulCampaigns || 0) + '+';
                }
            }
        })
        .catch(error => {
            console.error('Error loading achievements:', error);
        });
}

/**
 * 6. autoGenerateUserId() - Generates random ID during signup for display (not recommended)
 * Note: Backend should handle ID generation, this is for display only
 */
function autoGenerateUserId() {
    const roleSelect = document.getElementById('role');
    if (!roleSelect) return;
    
    roleSelect.addEventListener('change', function() {
        const role = this.value;
        if (role) {
            // This is just for display - backend will generate actual ID
            const prefix = role === 'organizer' ? '1' : '2';
            const randomNum = Math.floor(Math.random() * 100);
            console.log('Preview ID (backend will generate actual):', prefix + String(randomNum).padStart(2, '0'));
        }
    });
}

// ==================== ORGANIZER DASHBOARD FUNCTIONS ====================

/**
 * 7. countMyEvents() - Fetches all events created by organizer and displays count
 */
function countMyEvents() {
    fetch(`${BASE_PATH}/GetMyEventsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch events');
            return response.json();
        })
        .then(data => {
            // Update the dashboard overview - find box with "Total Events"
            const overviewBoxes = document.querySelectorAll('.grid .box');
            overviewBoxes.forEach(box => {
                const h4 = box.querySelector('h4');
                if (h4 && h4.textContent.includes('Total Events')) {
                    const p = box.querySelector('p');
                    if (p) {
                        p.textContent = data.count || data.events?.length || 0;
                    }
                }
            });
        })
        .catch(error => {
            console.error('Error counting events:', error);
        });
}

/**
 * Load organizer dashboard data - counts and recent events
 */
function loadOrganizerDashboard() {
    // Load recent events
    loadRecentEvents();
    
    // Load dashboard counts
    loadOrganizerCounts();
}

/**
 * Load recent events for organizer dashboard
 */
function loadRecentEvents() {
    fetch(`${BASE_PATH}/GetMyEventsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch events');
            return response.json();
        })
        .then(data => {
            const events = data.events || data || [];
            const container = document.getElementById('recentEvents');
            
            if (!container) return;
            
            if (events.length === 0) {
                container.innerHTML = '<div class="item">No upcoming events</div>';
                return;
            }
            
            // Show most recent events (last 5)
            const recent = events.slice(0, 5);
            
            container.innerHTML = recent.map(event => {
                const eventName = event.eventName || event.name || 'Event';
                const category = event.category || '';
                const budget = event.budget || event.requiredBudget || 0;
                const description = event.description || '';
                
                return `
                    <div class="item">
                        <div>
                            <strong>${eventName}</strong>
                            ${category ? `<p>Category: ${category}</p>` : ''}
                            ${budget > 0 ? `<p>Budget: ₹${budget}</p>` : ''}
                            ${description ? `<p style="font-size: 0.9em; color: #666;">${description.substring(0, 100)}${description.length > 100 ? '...' : ''}</p>` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        })
        .catch(error => {
            console.error('Error loading recent events:', error);
            const container = document.getElementById('recentEvents');
            if (container) {
                container.innerHTML = '<div class="item">No upcoming events</div>';
            }
        });
}

/**
 * Load organizer dashboard counts
 */
function loadOrganizerCounts() {
    // Load total events count
    fetch(`${BASE_PATH}/GetMyEventsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch events');
            return response.json();
        })
        .then(data => {
            const events = data.events || data || [];
            const totalEvents = events.length;
            
            const totalEventsEl = document.getElementById('totalEvents');
            if (totalEventsEl) {
                totalEventsEl.textContent = totalEvents;
            }
        })
        .catch(error => {
            console.error('Error loading events count:', error);
            const totalEventsEl = document.getElementById('totalEvents');
            if (totalEventsEl) {
                totalEventsEl.textContent = '0';
            }
        });
    
    // Load pending requests and approved sponsors counts
    fetch(`${BASE_PATH}/GetSponsorRequestsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch requests');
            return response.json();
        })
        .then(data => {
            const requests = data.requests || data || [];
            
            // Count by status
            let pendingRequests = 0;
            let approvedSponsors = 0;
            
            requests.forEach(request => {
                const status = (request.status || 'pending').toLowerCase();
                if (status === 'pending') {
                    pendingRequests++;
                } else if (status === 'approved') {
                    approvedSponsors++;
                }
            });
            
            // Update the counts
            const pendingEl = document.getElementById('pendingRequests');
            const approvedEl = document.getElementById('approvedSponsors');
            
            if (pendingEl) pendingEl.textContent = pendingRequests;
            if (approvedEl) approvedEl.textContent = approvedSponsors;
        })
        .catch(error => {
            console.error('Error loading sponsor requests counts:', error);
            // Try alternative endpoint for approved sponsors
            fetch(`${BASE_PATH}/GetApprovedSponsorsServlet`)
                .then(response => {
                    if (!response.ok) throw new Error('Failed to fetch sponsors');
                    return response.json();
                })
                .then(data => {
                    const sponsors = data.sponsors || data || [];
                    const approvedEl = document.getElementById('approvedSponsors');
                    if (approvedEl) {
                        approvedEl.textContent = sponsors.length;
                    }
                })
                .catch(err => {
                    console.error('Error loading approved sponsors:', err);
                    // Set defaults to 0 on error
                    const pendingEl = document.getElementById('pendingRequests');
                    const approvedEl = document.getElementById('approvedSponsors');
                    
                    if (pendingEl) pendingEl.textContent = '0';
                    if (approvedEl) approvedEl.textContent = '0';
                });
        });
}

/**
 * 8. addEvent() - Validates event form data and sends to CreateEventServlet
 */
function addEvent() {
    const form = document.querySelector('form[action="#"]');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const eventName = document.getElementById('eventName')?.value;
        const description = document.getElementById('description')?.value;
        const category = document.getElementById('category')?.value;
        const budget = document.getElementById('budget')?.value;

        // Validation
        if (!eventName || !description || !category || !budget) {
            alert('Please fill in all fields');
            return;
        }

        if (isNaN(budget) || parseFloat(budget) <= 0) {
            alert('Please enter a valid budget amount');
            return;
        }

        // Send to backend
        const formData = new FormData();
        formData.append('eventName', eventName);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('budget', budget);

        fetch(`${BASE_PATH}/CreateEventServlet`, {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) throw new Error('Failed to create event');
            return response.text();
        })
        .then(data => {
            alert('Event created successfully!');
            form.reset();
            // Reload events list
            if (typeof renderEventsList === 'function') {
                // Will be called after fetching events
                fetch(`${BASE_PATH}/GetMyEventsServlet`)
                    .then(r => r.json())
                    .then(events => renderEventsList(events.events || events));
            }
        })
        .catch(error => {
            console.error('Error creating event:', error);
            alert('Failed to create event. Please try again.');
        });
    });
}

/**
 * 9. renderEventsList(eventsArray) - Displays all events dynamically
 * @param {Array} eventsArray - Array of event objects
 */
function renderEventsList(eventsArray) {
    // Try to find the events list container (for manage_events page)
    const listContainer = document.getElementById('eventsList') || document.querySelector('.list');
    if (!listContainer) return;

    if (!eventsArray || eventsArray.length === 0) {
        listContainer.innerHTML = '<div class="item">No events found</div>';
        return;
    }

    listContainer.innerHTML = eventsArray.map(event => {
        const eventId = event.id || event.eventId;
        return `
            <div class="item" data-event-id="${eventId}">
                <div>
                    <strong>${event.eventName || event.name}</strong>
                    <p>${event.description || ''}</p>
                    <p>Category: ${event.category || 'N/A'} | Budget: ₹${event.budget || event.requiredBudget || 0}</p>
                </div>
                <div class="btn-row">
                    <button class="small-btn" onclick="editEvent('${eventId}')">Edit</button>
                    <button class="small-btn delete" onclick="deleteEvent('${eventId}')">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * 10. deleteEvent(eventId) - Sends delete request to backend and updates UI
 * @param {number|string} eventId - ID of event to delete
 */
function deleteEvent(eventId) {
    if (!confirm('Are you sure you want to delete this event?')) {
        return;
    }

    const formData = new FormData();
    formData.append('eventId', eventId);

    fetch(`${BASE_PATH}/DeleteEventServlet`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to delete event');
        return response.text();
    })
    .then(data => {
        alert('Event deleted successfully!');
        // Remove from UI
        const eventElement = document.querySelector(`[data-event-id="${eventId}"]`);
        if (eventElement) {
            eventElement.remove();
        }
        // Reload count
        if (typeof countMyEvents === 'function') {
            countMyEvents();
        }
    })
    .catch(error => {
        console.error('Error deleting event:', error);
        alert('Failed to delete event. Please try again.');
    });
}

/**
 * 11. editEvent(eventId) - Loads event data into form and updates via EditEventServlet
 * @param {number|string} eventId - ID of event to edit
 */
function editEvent(eventId) {
    // Fetch event data
    fetch(`${BASE_PATH}/GetEventServlet?eventId=${eventId}`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch event');
            return response.json();
        })
        .then(event => {
            // Populate form
            const eventNameInput = document.getElementById('eventName');
            const descriptionInput = document.getElementById('description');
            const categoryInput = document.getElementById('category');
            const budgetInput = document.getElementById('budget');

            if (eventNameInput) eventNameInput.value = event.eventName || event.name || '';
            if (descriptionInput) descriptionInput.value = event.description || '';
            if (categoryInput) categoryInput.value = event.category || '';
            if (budgetInput) budgetInput.value = event.budget || event.requiredBudget || '';

            // Change form to update mode
            const form = document.querySelector('form[action="#"]');
            if (form) {
                form.dataset.editMode = 'true';
                form.dataset.eventId = eventId;
                
                // Update submit handler
                form.onsubmit = function(e) {
                    e.preventDefault();
                    updateEvent(eventId);
                };
            }

            // Scroll to form
            form?.scrollIntoView({ behavior: 'smooth' });
        })
        .catch(error => {
            console.error('Error loading event:', error);
            alert('Failed to load event data.');
        });
}

/**
 * Helper function to update event
 */
function updateEvent(eventId) {
    const eventName = document.getElementById('eventName')?.value;
    const description = document.getElementById('description')?.value;
    const category = document.getElementById('category')?.value;
    const budget = document.getElementById('budget')?.value;

    if (!eventName || !description || !category || !budget) {
        alert('Please fill in all fields');
        return;
    }

    const formData = new FormData();
    formData.append('eventId', eventId);
    formData.append('eventName', eventName);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('budget', budget);

    fetch(`${BASE_PATH}/EditEventServlet`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to update event');
        return response.text();
    })
    .then(data => {
        alert('Event updated successfully!');
        const form = document.querySelector('form[action="#"]');
        if (form) {
            form.reset();
            delete form.dataset.editMode;
            delete form.dataset.eventId;
            form.onsubmit = null;
            addEvent(); // Re-attach original handler
        }
        // Reload events
        fetch(`${BASE_PATH}/GetMyEventsServlet`)
            .then(r => r.json())
            .then(events => renderEventsList(events.events || events));
    })
    .catch(error => {
        console.error('Error updating event:', error);
        alert('Failed to update event. Please try again.');
    });
}

/**
 * 12. loadSponsorRequests() - Loads all sponsor requests for organizer's events
 */
function loadSponsorRequests() {
    fetch(`${BASE_PATH}/GetSponsorRequestsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch requests');
            return response.json();
        })
        .then(data => {
            const listContainer = document.getElementById('requestsList') || document.querySelector('.list');
            if (!listContainer) return;

            const requests = data.requests || data || [];
            
            if (requests.length === 0) {
                listContainer.innerHTML = '<div class="item">No sponsor requests found</div>';
                return;
            }

            listContainer.innerHTML = requests.map(request => {
                const status = request.status || 'pending';
                const statusClass = status === 'approved' ? 'approved' : status === 'rejected' ? 'rejected' : '';
                const requestId = request.id || request.requestId;
                
                return `
                    <div class="item ${statusClass}" data-request-id="${requestId}" data-status="${status}">
                        <div>
                            <p><strong>${request.sponsorName || 'Sponsor'}</strong> wants to sponsor <strong>${request.eventName || 'Event'}</strong></p>
                            <p>Offer: ₹${request.amount || request.offerAmount || 0}</p>
                            ${request.message ? `<p>Message: ${request.message}</p>` : ''}
                            <p>Status: <strong>${status.toUpperCase()}</strong></p>
                        </div>
                        <div class="btn-row">
                            ${status === 'pending' ? `
                                <button class="small-btn approve" onclick="approveRequest('${requestId}')">Approve</button>
                                <button class="small-btn reject" onclick="rejectRequest('${requestId}')">Reject</button>
                            ` : ''}
                            <button class="small-btn" onclick="viewSponsorDetails('${requestId}')">View Details</button>
                        </div>
                    </div>
                `;
            }).join('');
        })
        .catch(error => {
            console.error('Error loading sponsor requests:', error);
            const listContainer = document.getElementById('requestsList') || document.querySelector('.list');
            if (listContainer) {
                listContainer.innerHTML = '<div class="item">Error loading requests. Please try again.</div>';
            }
        });
}

/**
 * 13. approveRequest(requestId) - Marks a sponsor request as "approved"
 * @param {number|string} requestId - ID of request to approve
 */
function approveRequest(requestId) {
    const formData = new FormData();
    formData.append('requestId', requestId);
    formData.append('action', 'approve');

    fetch(`${BASE_PATH}/UpdateRequestServlet`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to approve request');
        return response.text();
    })
    .then(data => {
        alert('Request approved successfully!');
        loadSponsorRequests(); // Reload list
    })
    .catch(error => {
        console.error('Error approving request:', error);
        alert('Failed to approve request. Please try again.');
    });
}

/**
 * 14. rejectRequest(requestId) - Marks a sponsor request as "rejected"
 * @param {number|string} requestId - ID of request to reject
 */
function rejectRequest(requestId) {
    if (!confirm('Are you sure you want to reject this request?')) {
        return;
    }

    const formData = new FormData();
    formData.append('requestId', requestId);
    formData.append('action', 'reject');

    fetch(`${BASE_PATH}/UpdateRequestServlet`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to reject request');
        return response.text();
    })
    .then(data => {
        alert('Request rejected.');
        loadSponsorRequests(); // Reload list
    })
    .catch(error => {
        console.error('Error rejecting request:', error);
        alert('Failed to reject request. Please try again.');
    });
}

/**
 * 15. viewSponsorDetails(requestId) - Opens page showing full details of sponsor
 * @param {number|string} requestId - ID of request to view
 */
function viewSponsorDetails(requestId) {
    fetch(`${BASE_PATH}/GetSponsorDetailsServlet?requestId=${requestId}`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch details');
            return response.json();
        })
        .then(data => {
            // Remove existing modal if any
            const existingModal = document.getElementById('sponsorDetailsModal');
            if (existingModal) existingModal.remove();
            
            // Create modal with inline styles
            const detailsHTML = `
                <div class="modal" id="sponsorDetailsModal" style="display: block; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0,0,0,0.4);">
                    <div class="modal-content" style="background-color: #fefefe; margin: 5% auto; padding: 20px; border: 1px solid #888; width: 80%; max-width: 600px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <span class="close" onclick="document.getElementById('sponsorDetailsModal').remove()" style="color: #aaa; float: right; font-size: 28px; font-weight: bold; cursor: pointer; line-height: 20px;">&times;</span>
                        <h3 style="margin-top: 0;">Sponsor Details</h3>
                        <div class="details" style="margin-top: 20px;">
                            <p><strong>Sponsor Name:</strong> ${data.sponsorName || 'N/A'}</p>
                            <p><strong>Organization:</strong> ${data.organization || 'N/A'}</p>
                            <p><strong>Email:</strong> ${data.email || 'N/A'}</p>
                            <p><strong>Phone:</strong> ${data.phone || 'N/A'}</p>
                            <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">
                            <p><strong>Event:</strong> ${data.eventName || 'N/A'}</p>
                            <p><strong>Offer Amount:</strong> ₹${data.amount || data.offerAmount || 0}</p>
                            <p><strong>Status:</strong> ${(data.status || 'pending').toUpperCase()}</p>
                            <p><strong>Message:</strong> ${data.message || 'No message'}</p>
                            <p><strong>Request Date:</strong> ${data.requestDate || 'N/A'}</p>
                        </div>
                        <button onclick="document.getElementById('sponsorDetailsModal').remove()" style="margin-top: 20px; padding: 10px 20px; background-color: #0d36a8; color: white; border: none; border-radius: 4px; cursor: pointer;">Close</button>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', detailsHTML);
            
            // Close modal when clicking outside
            document.getElementById('sponsorDetailsModal').addEventListener('click', function(e) {
                if (e.target === this) {
                    this.remove();
                }
            });
        })
        .catch(error => {
            console.error('Error loading sponsor details:', error);
            alert('Failed to load sponsor details.');
        });
}

/**
 * 16. loadUserProfile() - Loads user's profile info and displays it
 */
function loadUserProfile() {
    fetch(`${BASE_PATH}/GetUserProfileServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch profile');
            return response.json();
        })
        .then(user => {
            const userIdEl = document.getElementById('userId');
            const nameEl = document.getElementById('name');
            const emailEl = document.getElementById('email');
            const phoneEl = document.getElementById('phone');
            const roleEl = document.getElementById('role');
            const organizationEl = document.getElementById('organization');

            if (userIdEl) userIdEl.textContent = user.id || '-';
            if (nameEl) nameEl.textContent = user.name || '-';
            if (emailEl) emailEl.textContent = user.email || '-';
            if (phoneEl) phoneEl.textContent = user.phone || '-';
            if (roleEl) roleEl.textContent = user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '-';
            if (organizationEl) organizationEl.textContent = user.organization || '-';
        })
        .catch(error => {
            console.error('Error loading profile:', error);
            alert('Failed to load profile details. Please try again.');
        });
}

/**
 * 17. updateUserProfile() - Updates name, phone, email, organization, etc.
 */
function updateUserProfile() {
    const form = document.querySelector('.form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const phone = document.getElementById('phone')?.value;
        const password = document.getElementById('password')?.value;

        if (!name || !email || !phone) {
            alert('Please fill in all required fields');
            return;
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        if (password) {
            formData.append('password', password);
        }

        fetch(`${BASE_PATH}/UpdateProfileServlet`, {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) throw new Error('Failed to update profile');
            return response.text();
        })
        .then(data => {
            alert('Profile updated successfully!');
            if (password) {
                document.getElementById('password').value = '';
            }
        })
        .catch(error => {
            console.error('Error updating profile:', error);
            alert('Failed to update profile. Please try again.');
        });
    });
}

// ==================== SPONSOR DASHBOARD FUNCTIONS ====================

/**
 * 18. countAvailableEvents() - Counts total events available for sponsors
 */
function countAvailableEvents() {
    fetch(`${BASE_PATH}/GetAvailableEventsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch events');
            return response.json();
        })
        .then(data => {
            const count = data.count || (data.events ? data.events.length : 0);
            // Find box with "Available Events" or similar
            const overviewBoxes = document.querySelectorAll('.grid .box');
            overviewBoxes.forEach(box => {
                const h4 = box.querySelector('h4');
                if (h4 && (h4.textContent.includes('Available Events') || h4.textContent.includes('Total Sponsored'))) {
                    const p = box.querySelector('p');
                    if (p) {
                        p.textContent = count;
                    }
                }
            });
        })
        .catch(error => {
            console.error('Error counting available events:', error);
        });
}

/**
 * Load sponsor dashboard data - counts and recommended events
 */
function loadSponsorDashboard() {
    // Load recommended events
    loadRecommendedEvents();
    
    // Load sponsorship counts
    loadSponsorshipCounts();
}

/**
 * Load recommended events for sponsor dashboard
 */
function loadRecommendedEvents() {
    // Try GetAvailableEventsServlet first, fallback to GetAllEventsServlet
    const endpoints = [
        `${BASE_PATH}/GetAvailableEventsServlet`,
        `${BASE_PATH}/GetAllEventsServlet`
    ];
    
    let currentEndpoint = 0;
    
    function tryFetch() {
        fetch(endpoints[currentEndpoint])
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch events');
                return response.json();
            })
            .then(data => {
                const events = data.events || data || [];
                const container = document.getElementById('recommendedEvents');
                
                if (!container) return;
                
                if (events.length === 0) {
                    container.innerHTML = '<div class="item">No upcoming events</div>';
                    return;
                }
                
                // Show first 5 events as recommended
                const recommended = events.slice(0, 5);
                
                container.innerHTML = recommended.map(event => {
                    const eventName = event.eventName || event.name || 'Event';
                    const college = event.college || event.organizerName || '';
                    const city = event.city || '';
                    const category = event.category || '';
                    
                    return `
                        <div class="item">
                            <div>
                                <strong>${eventName}</strong>
                                ${college ? `<p>${college}</p>` : ''}
                                ${city ? `<p style="font-size: 0.9em; color: #666;">📍 ${city}</p>` : ''}
                                ${category ? `<p style="font-size: 0.85em; color: #888;">Category: ${category}</p>` : ''}
                            </div>
                        </div>
                    `;
                }).join('');
            })
            .catch(error => {
                console.error('Error loading recommended events:', error);
                // Try next endpoint if available
                currentEndpoint++;
                if (currentEndpoint < endpoints.length) {
                    tryFetch();
                } else {
                    // If all endpoints fail, show message
                    const container = document.getElementById('recommendedEvents');
                    if (container) {
                        container.innerHTML = '<div class="item">No upcoming events</div>';
                    }
                }
            });
    }
    
    tryFetch();
}

/**
 * Load sponsorship counts for dashboard
 */
function loadSponsorshipCounts() {
    fetch(`${BASE_PATH}/GetMySponsorshipsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch sponsorships');
            return response.json();
        })
        .then(data => {
            const sponsorships = data.sponsorships || data || [];
            
            // Count by status
            let totalSponsored = 0;
            let activeSponsorships = 0;
            let pendingOffers = 0;
            
            sponsorships.forEach(sponsorship => {
                const status = (sponsorship.status || 'pending').toLowerCase();
                totalSponsored++;
                
                if (status === 'approved' || status === 'active') {
                    activeSponsorships++;
                } else if (status === 'pending') {
                    pendingOffers++;
                }
            });
            
            // Update the counts
            const totalEl = document.getElementById('totalSponsored');
            const activeEl = document.getElementById('activeSponsorships');
            const pendingEl = document.getElementById('pendingOffers');
            
            if (totalEl) totalEl.textContent = totalSponsored;
            if (activeEl) activeEl.textContent = activeSponsorships;
            if (pendingEl) pendingEl.textContent = pendingOffers;
        })
        .catch(error => {
            console.error('Error loading sponsorship counts:', error);
            // Set defaults to 0 on error
            const totalEl = document.getElementById('totalSponsored');
            const activeEl = document.getElementById('activeSponsorships');
            const pendingEl = document.getElementById('pendingOffers');
            
            if (totalEl) totalEl.textContent = '0';
            if (activeEl) activeEl.textContent = '0';
            if (pendingEl) pendingEl.textContent = '0';
        });
}

/**
 * 19. loadMySponsorships() - Fetches all sponsorships (pending/approved/completed)
 */
function loadMySponsorships() {
    fetch(`${BASE_PATH}/GetMySponsorshipsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch sponsorships');
            return response.json();
        })
        .then(data => {
            const listContainer = document.getElementById('sponsorshipsList') || document.querySelector('.list');
            if (!listContainer) return;

            const sponsorships = data.sponsorships || data || [];
            
            if (sponsorships.length === 0) {
                listContainer.innerHTML = '<div class="item">No sponsorships found</div>';
                return;
            }

            listContainer.innerHTML = sponsorships.map(sponsorship => {
                const status = sponsorship.status || 'pending';
                return `
                    <div class="item sponsorship-item" data-status="${status}" data-sponsorship-id="${sponsorship.id || sponsorship.sponsorshipId}">
                        <div>
                            <strong>${sponsorship.eventName || 'Event'}</strong>
                            <p>Organizer: ${sponsorship.organizerName || 'N/A'}</p>
                            <p>Amount: ₹${sponsorship.amount || sponsorship.offerAmount || 0}</p>
                            <p>Status: <strong>${status.toUpperCase()}</strong></p>
                            ${sponsorship.eventDate ? `<p>Event Date: ${sponsorship.eventDate}</p>` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        })
        .catch(error => {
            console.error('Error loading sponsorships:', error);
            const listContainer = document.getElementById('sponsorshipsList') || document.querySelector('.list');
            if (listContainer) {
                listContainer.innerHTML = '<div class="item">Error loading sponsorships. Please try again.</div>';
            }
        });
}

/**
 * 20. filterSponsorships(status) - Filters sponsorship cards by status (UI only)
 * @param {string} status - 'pending', 'approved', 'completed', or 'all'
 */
function filterSponsorships(status) {
    const items = document.querySelectorAll('.sponsorship-item');
    items.forEach(item => {
        if (status === 'all' || item.dataset.status === status) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

/**
 * 21. browseEvents() - Loads all events available for sponsorship
 */
function browseEvents() {
    fetch(`${BASE_PATH}/GetAvailableEventsServlet`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch events');
            return response.json();
        })
        .then(data => {
            const listContainer = document.getElementById('eventsList') || document.querySelector('.list');
            if (!listContainer) return;

            const events = data.events || data || [];
            
            if (events.length === 0) {
                listContainer.innerHTML = '<div class="item">No events available</div>';
                return;
            }

            listContainer.innerHTML = events.map(event => {
                const eventId = event.id || event.eventId;
                const hasRequest = event.hasRequest || false;
                const requestStatus = event.requestStatus || '';
                
                return `
                    <div class="item" data-event-id="${eventId}">
                        <div>
                            <strong>${event.eventName || event.name}</strong>
                            <p>${event.description || ''}</p>
                            <p>Category: ${event.category || 'N/A'} | Required Budget: ₹${event.budget || event.requiredBudget || 0}</p>
                            <p>Organizer: ${event.organizerName || 'N/A'}</p>
                        </div>
                        <div class="btn-row">
                            ${hasRequest ? `
                                <button class="small-btn" disabled>${requestStatus.toUpperCase()}</button>
                                <button class="small-btn" onclick="checkRequestStatus('${eventId}')">Check Status</button>
                            ` : `
                                <button class="small-btn" onclick="sendSponsorRequest('${eventId}')">Sponsor</button>
                            `}
                        </div>
                    </div>
                `;
            }).join('');
        })
        .catch(error => {
            console.error('Error browsing events:', error);
            const listContainer = document.getElementById('eventsList') || document.querySelector('.list');
            if (listContainer) {
                listContainer.innerHTML = '<div class="item">Error loading events. Please try again.</div>';
            }
        });
}

/**
 * 22. sendSponsorRequest(eventId) - Sends a sponsorship offer/message
 * @param {number|string} eventId - ID of event to sponsor
 */
function sendSponsorRequest(eventId) {
    const amount = prompt('Enter your sponsorship amount (₹):');
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    const message = prompt('Enter your message (optional):') || '';

    const formData = new FormData();
    formData.append('eventId', eventId);
    formData.append('amount', amount);
    formData.append('message', message);

    fetch(`${BASE_PATH}/SendRequestServlet`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to send request');
        return response.text();
    })
    .then(data => {
        alert('Sponsorship request sent successfully!');
        browseEvents(); // Reload to show updated status
    })
    .catch(error => {
        console.error('Error sending request:', error);
        alert('Failed to send request. Please try again.');
    });
}

// Make functions globally available
window.sendSponsorRequest = sendSponsorRequest;
window.checkRequestStatus = checkRequestStatus;
window.approveRequest = approveRequest;
window.rejectRequest = rejectRequest;
window.viewSponsorDetails = viewSponsorDetails;
window.editEvent = editEvent;
window.deleteEvent = deleteEvent;
window.loadSponsorRequests = loadSponsorRequests;
window.browseEvents = browseEvents;
window.loadMySponsorships = loadMySponsorships;
window.filterSponsorships = filterSponsorships;

/**
 * 23. checkRequestStatus(eventId) - Shows pending/approved/rejected for events already requested
 * @param {number|string} eventId - ID of event to check
 */
function checkRequestStatus(eventId) {
    fetch(`${BASE_PATH}/GetRequestStatusServlet?eventId=${eventId}`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch status');
            return response.json();
        })
        .then(data => {
            const status = data.status || 'pending';
            alert(`Your sponsorship request status: ${status.toUpperCase()}`);
        })
        .catch(error => {
            console.error('Error checking status:', error);
            alert('Failed to check request status.');
        });
}

// ==================== AUTHENTICATION FUNCTIONS ====================

/**
 * 24. validateLoginForm() - Checks email & password are not empty
 */
function validateLoginForm() {
    const form = document.querySelector('form[action="Login"]');
    if (!form) return true;

    form.addEventListener('submit', function(e) {
        const userId = document.getElementById('userId')?.value;
        const password = document.getElementById('password')?.value;
        const role = document.getElementById('role')?.value;

        if (!userId || !password || !role) {
            e.preventDefault();
            alert('Please fill in all fields');
            return false;
        }

        if (userId.trim() === '') {
            e.preventDefault();
            alert('User ID cannot be empty');
            return false;
        }

        if (password.trim() === '') {
            e.preventDefault();
            alert('Password cannot be empty');
            return false;
        }

        return true;
    });
}

/**
 * 25. validateSignupForm() - Validates name, email, password, phone, and role
 */
function validateSignupForm() {
    const form = document.querySelector('form[action="Signup"]');
    if (!form) return true;

    form.addEventListener('submit', function(e) {
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value;
        const organization = document.getElementById('organization')?.value;
        const role = document.getElementById('role')?.value;

        // Check all required fields
        if (!name || !email || !password || !organization || !role) {
            e.preventDefault();
            alert('Please fill in all required fields');
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            alert('Please enter a valid email address');
            return false;
        }

        // Validate password length
        if (password.length < 6) {
            e.preventDefault();
            alert('Password must be at least 6 characters long');
            return false;
        }

        // Validate name
        if (name.trim().length < 2) {
            e.preventDefault();
            alert('Name must be at least 2 characters long');
            return false;
        }

        return true;
    });
}

/**
 * 26. logoutUser() - Clears session and redirects user to homepage/login page
 */
function logoutUser() {
    fetch(`${BASE_PATH}/Logout`)
        .then(() => {
            window.location.href = `${BASE_PATH}/index.html`;
        })
        .catch(error => {
            console.error('Error logging out:', error);
            // Still redirect even if fetch fails
            window.location.href = `${BASE_PATH}/index.html`;
        });
}

// ==================== INITIALIZATION ====================

/**
 * Initialize functions based on current page
 */
document.addEventListener('DOMContentLoaded', function() {
    const currentPath = window.location.pathname;

    // Homepage functions
    if (currentPath.includes('index.html') || currentPath.endsWith('/') || currentPath === '' || currentPath.endsWith('/UniLink_Backend') || currentPath.endsWith('/UniLink_Backend/')) {
        searchEvents();
        // Initialize carousel
        const slides = document.querySelector('.slides');
        if (slides) {
            slides.dataset.currentIndex = '0';
            loadAchievements();
        }
    }

    // Signup page
    if (currentPath.includes('signup.html')) {
        validateSignupForm();
        autoGenerateUserId();
        
        // Pre-select role from URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const role = urlParams.get('role');
        if (role) {
            const roleSelect = document.getElementById('role');
            if (roleSelect) {
                roleSelect.value = role;
            }
        }
    }

    // Login page
    if (currentPath.includes('login.html')) {
        validateLoginForm();
    }

    // Organizer Dashboard
    if (currentPath.includes('organizer_dashboard.html')) {
        loadOrganizerDashboard();
    }

    // Manage Events
    if (currentPath.includes('manage_events.html')) {
        addEvent();
        fetch(`${BASE_PATH}/GetMyEventsServlet`)
            .then(r => r.json())
            .then(data => renderEventsList(data.events || data))
            .catch(err => console.error('Error loading events:', err));
    }

    // Sponsor Requests
    if (currentPath.includes('sponsor_requests.html')) {
        loadSponsorRequests();
    }

    // Profile page
    if (currentPath.includes('profile.html')) {
        loadUserProfile();
    }

    // Sponsor Dashboard
    if (currentPath.includes('sponsor_dashboard.html')) {
        loadSponsorDashboard();
    }

    // Browse Events
    if (currentPath.includes('browse_events.html')) {
        browseEvents();
    }

    // My Sponsorships
    if (currentPath.includes('my_sponsorships.html')) {
        loadMySponsorships();
    }
});

