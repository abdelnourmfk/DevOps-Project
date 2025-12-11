// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('Mini Projet DevOps - Page Loaded');
  initializeApp();
});

// Initialize application
function initializeApp() {
  setupEventListeners();
  loadContent();
}

// Setup event listeners
function setupEventListeners() {
  // Add click listeners to buttons if any
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('click', handleButtonClick);
  });

  // Add smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Handle button clicks
function handleButtonClick(event) {
  console.log('Button clicked:', event.target.textContent);
  event.target.classList.add('active');
  setTimeout(() => {
    event.target.classList.remove('active');
  }, 300);
}

// Load dynamic content
function loadContent() {
  console.log('Content loaded successfully');
  // Add your content loading logic here
  // render authors if element exists
  renderAuthors();
}

// Authors data (update names/roles/links as needed)
const AUTHORS = [
  { name: 'Abdelnour MOUFFOK', role: 'Lead', profile: 'https://gitlab.com/abdelnourmfk' },
  { name: 'Younes BENNACEUR', role: 'Contributor' },
  { name: 'Adel HAMZAOUI', role: 'Contributor' },
  { name: 'Mohammed BAGHARNOUT', role: 'Contributor' }
];

// Render authors into #authors-list
function renderAuthors() {
  const container = document.getElementById('authors-list');
  if (!container) return;
  container.innerHTML = AUTHORS.map(a => `
    <div class="card">
      <h3 class="card-title">${a.name}</h3>
      <p class="mb-1">${a.role || ''}</p>
      ${a.profile ? `<p><a href="${a.profile}" target="_blank" rel="noopener">${a.profile}</a></p>` : ''}
    </div>
  `).join('');
}

// Utility: Check API health
function checkHealth() {
  fetch('http://localhost/health')
    .then(response => response.json())
    .then(data => console.log('Health check passed:', data))
    .catch(error => console.error('Health check failed:', error));
}

// Utility: Format date
function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR');
}

// Utility: Log page analytics
function logAnalytics(eventName, eventData) {
  console.log(`[Analytics] ${eventName}:`, eventData);
}

// Export functions for external use
window.app = {
  checkHealth,
  formatDate,
  logAnalytics,
  renderAuthors
};