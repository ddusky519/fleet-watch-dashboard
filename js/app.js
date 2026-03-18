import { renderVehicleList, renderDashboard, openModalForAdd, openModalForEdit, closeModal, showToast } from './ui.js';
import { addToWatch, updateWatch, removeFromWatch } from './dashboard.js';

// App initialization
document.addEventListener('DOMContentLoaded', () => {
  initApp();
  registerServiceWorker();
});

function initApp() {
  // Initial Renders
  renderVehicleList();
  renderDashboard();

  // 1. Search filter event (Auto-complete dropdown)
  const searchInput = document.getElementById('vehicle-search');
  searchInput.addEventListener('input', (e) => {
    renderVehicleList(e.target.value);
  });

  searchInput.addEventListener('focus', (e) => {
    if (e.target.value) {
      renderVehicleList(e.target.value);
    }
  });

  // Hide dropdown when clicking completely outside search area
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-search-container')) {
      document.getElementById('search-dropdown').style.display = 'none';
    }
  });

  // 2. Click events on the Vehicle List Dropdown (clicking entire row)
  document.getElementById('vehicle-list').addEventListener('click', (e) => {
    const item = e.target.closest('.list-item');
    if (!item || item.classList.contains('watched')) return;
    
    // Hide dropdown and clear search
    document.getElementById('search-dropdown').style.display = 'none';
    searchInput.value = '';
    
    const vehicleId = item.dataset.id;
    openModalForAdd(vehicleId);
  });

  // 3. Click events on the Dashboard Grid (Edit / Remove)
  document.getElementById('dashboard-grid').addEventListener('click', (e) => {
    const editBtn = e.target.closest('.edit-btn');
    if (editBtn) {
      openModalForEdit(editBtn.dataset.entryId);
      return;
    }

    const removeBtn = e.target.closest('.remove-btn');
    if (removeBtn) {
      if (confirm('Are you sure you want to remove this vehicle from your dashboard?')) {
        removeFromWatch(removeBtn.dataset.entryId);
        renderDashboard();
        showToast('Vehicle removed from dashboard', 'success');
      }
    }
  });

  // 4. Modal events (Close, Cancel, Form Submit)
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);

  // Close modal on clicking outside
  document.getElementById('watch-modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'watch-modal-overlay') {
      closeModal();
    }
  });

  document.getElementById('watch-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const vehicleId = document.getElementById('modal-vehicle-id').value;
    const entryId = document.getElementById('modal-entry-id').value;
    const issueNum = document.getElementById('issue-number').value.trim();
    const comments = document.getElementById('comments').value.trim();

    try {
      if (entryId) {
        // Edit existing
        updateWatch(entryId, issueNum, comments);
        showToast('Watch entry updated successfully', 'success');
      } else {
        // Add new
        addToWatch(vehicleId, issueNum, comments);
        showToast('Vehicle added to dashboard', 'success');
      }
      
      closeModal();
      renderDashboard();

    } catch (err) {
      showToast(err.message, 'error');
    }
  });

}

// Service Worker Registration for PWA caching
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('ServiceWorker registration successful:', reg.scope))
        .catch(err => console.log('ServiceWorker registration failed:', err));
    });
  }
}
