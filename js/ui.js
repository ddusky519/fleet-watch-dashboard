import { searchVehicles, getVehicleById } from './vehicles.js';
import { isWatched, getWatchList } from './dashboard.js';

// DOM Elements
const elements = {
  vehicleList: document.getElementById('vehicle-list'),
  dashboardGrid: document.getElementById('dashboard-grid'),
  emptyState: document.getElementById('dashboard-empty'),
  
  modalOverlay: document.getElementById('watch-modal-overlay'),
  modalForm: document.getElementById('watch-form'),
  modalTitle: document.getElementById('modal-title'),
  modalVehicleSummary: document.getElementById('modal-vehicle-summary'),
  modalVehicleId: document.getElementById('modal-vehicle-id'),
  modalEntryId: document.getElementById('modal-entry-id'),
  issueInput: document.getElementById('issue-number'),
  commentsInput: document.getElementById('comments'),
  modalCloseBtn: document.getElementById('modal-close'),
  modalCancelBtn: document.getElementById('modal-cancel'),
  
  toastContainer: document.getElementById('toast-container'),
  searchDropdown: document.getElementById('search-dropdown'),
  searchInput: document.getElementById('vehicle-search')
};

// --- Renders ---

export function renderVehicleList(query = '') {
  const vehicles = searchVehicles(query);
  elements.vehicleList.innerHTML = '';
  
  if (!query) {
    elements.searchDropdown.style.display = 'none';
    return;
  }
  
  elements.searchDropdown.style.display = 'block';

  if (vehicles.length === 0) {
    elements.vehicleList.innerHTML = `<div style="padding: 1rem; color: var(--text-muted); text-align: center;">No vehicles found for "${query}".</div>`;
    return;
  }

  vehicles.forEach(v => {
    const watched = isWatched(v.id);
    const div = document.createElement('div');
    div.className = `list-item ${watched ? 'watched' : ''}`;
    div.dataset.id = v.id; // Store ID on the row for click events
    div.innerHTML = `
      <div class="item-info">
        <h4>${v.name}</h4>
        <p>${v.year} ${v.make} ${v.model} • ${v.vin}</p>
      </div>
      <div class="badge" style="font-size: 0.7rem; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px;">
        ${watched ? 'Added' : v.status}
      </div>
    `;
    elements.vehicleList.appendChild(div);
  });
}

export function renderDashboard() {
  const watchList = getWatchList();
  
  if (watchList.length === 0) {
    elements.emptyState.style.display = 'flex';
    elements.dashboardGrid.style.display = 'none';
    elements.dashboardGrid.innerHTML = '';
    return;
  }

  elements.emptyState.style.display = 'none';
  elements.dashboardGrid.style.display = 'grid';
  elements.dashboardGrid.innerHTML = '';

  // Sort newest first
  const sortedList = [...watchList].sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));

  sortedList.forEach(entry => {
    const v = getVehicleById(entry.vehicleId);
    if (!v) return; // Vehicle data missing

    const div = document.createElement('div');
    div.className = 'watch-card';
    
    // Format date
    const dateAdded = new Date(entry.addedAt).toLocaleDateString(undefined, {
      month: 'short', day: 'numeric', year: 'numeric'
    });

    const isUpdated = entry.updatedAt ? `(Updated)` : '';

    div.innerHTML = `
      <div class="card-header">
        <div class="card-title">
          <h3>${v.name}</h3>
          <p>${v.year} ${v.make} ${v.model} • ${v.vin}</p>
        </div>
        <div class="card-actions">
          <button class="btn btn-secondary btn-small edit-btn" title="Edit Entry" data-entry-id="${entry.entryId}">Edit</button>
          <button class="btn btn-danger btn-small remove-btn" title="Remove" data-entry-id="${entry.entryId}">Remove</button>
        </div>
      </div>
      <div class="card-body">
        <div class="issue-badge">
          🚨 ${escapeHTML(entry.issueNumber)}
        </div>
        ${entry.comments ? `<div class="comments-box">${escapeHTML(entry.comments)}</div>` : '<div class="comments-box" style="color: rgba(255,255,255,0.2); font-style: italic;">No comments provided.</div>'}
      </div>
      <div class="card-footer">
        Added ${dateAdded} ${isUpdated}
      </div>
    `;
    elements.dashboardGrid.appendChild(div);
  });
}

// --- Modals ---

export function openModalForAdd(vehicleId) {
  const v = getVehicleById(vehicleId);
  if (!v) return;
  
  elements.modalTitle.textContent = 'Add to Watch Dashboard';
  elements.modalVehicleSummary.innerHTML = `
    <h4>${v.name}</h4>
    <p>${v.year} ${v.make} ${v.model} • VIN: ${v.vin}</p>
  `;
  
  elements.modalVehicleId.value = vehicleId;
  elements.modalEntryId.value = '';
  elements.issueInput.value = '';
  elements.commentsInput.value = '';
  
  showModal();
}

export function openModalForEdit(entryId) {
  const watchList = getWatchList();
  const entry = watchList.find(e => e.entryId === entryId);
  if (!entry) return;
  
  const v = getVehicleById(entry.vehicleId);
  if (!v) return;

  elements.modalTitle.textContent = 'Edit Watch Entry';
  elements.modalVehicleSummary.innerHTML = `
    <h4>${v.name}</h4>
    <p>${v.year} ${v.make} ${v.model} • VIN: ${v.vin}</p>
  `;

  elements.modalVehicleId.value = entry.vehicleId;
  elements.modalEntryId.value = entry.entryId;
  elements.issueInput.value = entry.issueNumber;
  elements.commentsInput.value = entry.comments;

  showModal();
}

export function closeModal() {
  elements.modalOverlay.classList.remove('active');
}

function showModal() {
  elements.modalOverlay.classList.add('active');
  // Focus the first input a tick later so layout completes
  setTimeout(() => elements.issueInput.focus(), 50);
}

// --- Toasts ---

export function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'ℹ️';
  if(type === 'success') icon = '✅';
  if(type === 'error') icon = '❌';

  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  elements.toastContainer.appendChild(toast);

  // Remove toast after 3s
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

// --- Utils ---

// Basic HTML escaping for user inputs to prevent XSS
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
