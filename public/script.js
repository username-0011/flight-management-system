// Global variables
let flights = [];
let currentEditingFlight = null;

// DOM elements
const searchFlightsBtn = document.getElementById('searchFlights');
const addFlightForm = document.getElementById('addFlightForm');
const editFlightModal = document.getElementById('editFlightModal');
const loadingSpinner = document.getElementById('loadingSpinner');
const notification = document.getElementById('notification');
const notificationMessage = document.getElementById('notificationMessage');
const closeNotification = document.getElementById('closeNotification');

// API Base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadAllFlights();
});

function initializeApp() {
    // Set up any initial configurations
    console.log('Flight Manager initialized');
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Forms
    addFlightForm.addEventListener('submit', handleAddFlight);
    
    // Search
    searchFlightsBtn.addEventListener('click', searchFlights);
    
    // Modal
    setupModalListeners();
    
    // Notification
    closeNotification.addEventListener('click', hideNotification);
}

function setupModalListeners() {
    // Close modals
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', hideAllModals);
    });
    
    // Close on outside click
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            hideAllModals();
        }
    });
}

// Navigation functions
function handleNavigation(e) {
    e.preventDefault();
    const target = e.target.getAttribute('href').substring(1);
    showSection(target);
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    e.target.classList.add('active');
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        
        // Load data for specific sections
        if (sectionId === 'flights') {
            loadAllFlights();
        }
    }
}

// Flight management functions
async function loadAllFlights() {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/flights`);
        const data = await response.json();
        
        if (data.success) {
            flights = data.data;
            displayFlights(flights);
        } else {
            showNotification(data.message || 'Failed to load flights', 'error');
        }
    } catch (error) {
        console.error('Load flights error:', error);
        showNotification('Failed to load flights', 'error');
    } finally {
        hideLoading();
    }
}

function displayFlights(flightsToShow) {
    const flightsContainer = document.getElementById('flightsList');
    
    if (flightsToShow.length === 0) {
        flightsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-plane"></i>
                <h3>No flights found</h3>
                <p>Get started by adding your first flight</p>
                <button class="btn btn-primary" onclick="showSection('add-flight')">
                    <i class="fas fa-plus"></i> Add Flight
                </button>
            </div>
        `;
        return;
    }
    
    flightsContainer.innerHTML = flightsToShow.map(flight => `
        <div class="flight-card">
            <div class="flight-header">
                <div class="flight-name">${flight.name}</div>
                <div class="flight-actions">
                    <button class="btn btn-outline btn-sm" onclick="editFlight('${flight._id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteFlight('${flight._id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
            <div class="flight-route">
                <div class="origin">
                    <div class="city">${flight.origin}</div>
                </div>
                <div class="route-arrow">
                    <i class="fas fa-arrow-right"></i>
                </div>
                <div class="destination">
                    <div class="city">${flight.destination}</div>
                </div>
            </div>
            <div class="flight-info">
                <div class="price">$${flight.price}</div>
            </div>
        </div>
    `).join('');
}

async function handleAddFlight(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const flightData = {
        name: formData.get('name'),
        origin: formData.get('origin'),
        destination: formData.get('destination'),
        price: parseFloat(formData.get('price'))
    };
    
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/flights`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(flightData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('Flight added successfully!', 'success');
            clearForm();
            loadAllFlights();
            showSection('flights');
        } else {
            showNotification(data.message || 'Failed to add flight', 'error');
        }
    } catch (error) {
        console.error('Add flight error:', error);
        showNotification('Failed to add flight', 'error');
    } finally {
        hideLoading();
    }
}

function editFlight(flightId) {
    const flight = flights.find(f => f._id === flightId);
    if (!flight) return;
    
    currentEditingFlight = flight;
    showEditModal(flight);
}

function showEditModal(flight) {
    const editContent = document.getElementById('editFlightContent');
    
    editContent.innerHTML = `
        <form id="editFlightForm">
            <div class="form-group">
                <label for="editName">Flight Name *</label>
                <input type="text" id="editName" name="name" value="${flight.name}" required>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="editOrigin">Origin *</label>
                    <input type="text" id="editOrigin" name="origin" value="${flight.origin}" required>
                </div>
                <div class="form-group">
                    <label for="editDestination">Destination *</label>
                    <input type="text" id="editDestination" name="destination" value="${flight.destination}" required>
                </div>
            </div>
            
            <div class="form-group">
                <label for="editPrice">Price ($) *</label>
                <input type="number" id="editPrice" name="price" value="${flight.price}" min="0" step="0.01" required>
            </div>
            
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-save"></i> Update Flight
                </button>
                <button type="button" class="btn btn-outline" onclick="hideAllModals()">
                    <i class="fas fa-times"></i> Cancel
                </button>
            </div>
        </form>
    `;
    
    document.getElementById('editFlightForm').addEventListener('submit', handleUpdateFlight);
    showModal('editFlightModal');
}

async function handleUpdateFlight(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const flightData = {
        name: formData.get('name'),
        origin: formData.get('origin'),
        destination: formData.get('destination'),
        price: parseFloat(formData.get('price'))
    };
    
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/flights/${currentEditingFlight._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(flightData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('Flight updated successfully!', 'success');
            hideAllModals();
            loadAllFlights();
        } else {
            showNotification(data.message || 'Failed to update flight', 'error');
        }
    } catch (error) {
        console.error('Update flight error:', error);
        showNotification('Failed to update flight', 'error');
    } finally {
        hideLoading();
    }
}

async function deleteFlight(flightId) {
    if (!confirm('Are you sure you want to delete this flight?')) return;
    
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/flights/${flightId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('Flight deleted successfully!', 'success');
            loadAllFlights();
        } else {
            showNotification(data.message || 'Failed to delete flight', 'error');
        }
    } catch (error) {
        console.error('Delete flight error:', error);
        showNotification('Failed to delete flight', 'error');
    } finally {
        hideLoading();
    }
}

// Search functions
async function searchFlights() {
    const origin = document.getElementById('searchOrigin').value;
    const destination = document.getElementById('searchDestination').value;
    const name = document.getElementById('searchName').value;
    
    if (!origin && !destination && !name) {
        showNotification('Please enter at least one search criteria', 'error');
        return;
    }
    
    try {
        showLoading();
        let url = `${API_BASE_URL}/flights/search?`;
        const params = [];
        
        if (origin) params.push(`origin=${encodeURIComponent(origin)}`);
        if (destination) params.push(`destination=${encodeURIComponent(destination)}`);
        if (name) params.push(`name=${encodeURIComponent(name)}`);
        
        url += params.join('&');
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success) {
            displaySearchResults(data.data);
        } else {
            showNotification(data.message || 'No flights found', 'error');
        }
    } catch (error) {
        console.error('Search error:', error);
        showNotification('Search failed. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

function displaySearchResults(searchResults) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (searchResults.length === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h3>No flights found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = `
        <h3>Search Results (${searchResults.length} flights found)</h3>
        <div class="search-results-list">
            ${searchResults.map(flight => `
                <div class="flight-card">
                    <div class="flight-header">
                        <div class="flight-name">${flight.name}</div>
                    </div>
                    <div class="flight-route">
                        <div class="origin">
                            <div class="city">${flight.origin}</div>
                        </div>
                        <div class="route-arrow">
                            <i class="fas fa-arrow-right"></i>
                        </div>
                        <div class="destination">
                            <div class="city">${flight.destination}</div>
                        </div>
                    </div>
                    <div class="flight-info">
                        <div class="price">$${flight.price}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Utility functions
function clearForm() {
    document.getElementById('addFlightForm').reset();
}

function showModal(modalId) {
    hideAllModals();
    document.getElementById(modalId).style.display = 'block';
}

function hideAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function showLoading() {
    loadingSpinner.style.display = 'flex';
}

function hideLoading() {
    loadingSpinner.style.display = 'none';
}

function showNotification(message, type = 'success') {
    notificationMessage.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'flex';
    
    setTimeout(() => {
        hideNotification();
    }, 5000);
}

function hideNotification() {
    notification.style.display = 'none';
}