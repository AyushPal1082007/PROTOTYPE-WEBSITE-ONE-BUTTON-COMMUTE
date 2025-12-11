// ========================= AUTHENTICATION =========================
const authModal = document.getElementById('authModal');
const signInBtn = document.getElementById('signInBtn');
const modalClose = document.getElementById('modalClose');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const switchToSignUp = document.getElementById('switchToSignUp');
const switchToSignIn = document.getElementById('switchToSignIn');
const signInSubmit = document.getElementById('signInSubmit');
const signUpSubmit = document.getElementById('signUpSubmit');
const authSection = document.getElementById('authSection');
const modalTitle = document.getElementById('modalTitle');

// Check if user is logged in
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('commuteUser'));
    if (user) {
        displayUserInfo(user);
    }
}

// Display user info in header
function displayUserInfo(user) {
    authSection.innerHTML = `
        <div class="user-info">
            <div class="user-avatar-small">${user.name.charAt(0).toUpperCase()}</div>
            <span>${user.name}</span>
        </div>
        <button class="btn btn-danger" id="logoutBtn">Logout</button>
    `;
    
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', handleLogout);
}

// Open auth modal
if (signInBtn) {
    signInBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        showSignInForm();
    });
}

// Close modal
if (modalClose) {
    modalClose.addEventListener('click', () => {
        authModal.classList.remove('active');
    });
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.classList.remove('active');
    }
});

// Switch to sign up form
if (switchToSignUp) {
    switchToSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        showSignUpForm();
    });
}

// Switch to sign in form
if (switchToSignIn) {
    switchToSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        showSignInForm();
    });
}

function showSignInForm() {
    signInForm.style.display = 'flex';
    signUpForm.style.display = 'none';
    modalTitle.textContent = 'Sign In';
}

function showSignUpForm() {
    signInForm.style.display = 'none';
    signUpForm.style.display = 'flex';
    modalTitle.textContent = 'Sign Up';
}

// Handle sign in
if (signInSubmit) {
    signInSubmit.addEventListener('click', () => {
        const email = document.getElementById('signInEmail').value;
        const password = document.getElementById('signInPassword').value;
        
        if (email && password) {
            const user = {
                name: email.split('@')[0],
                email: email,
                trips: 15,
                streak: 3
            };
            
            localStorage.setItem('commuteUser', JSON.stringify(user));
            displayUserInfo(user);
            authModal.classList.remove('active');
            
            // Clear form
            document.getElementById('signInEmail').value = '';
            document.getElementById('signInPassword').value = '';
            
            showNotification('Successfully signed in!');
        }
    });
}

// Handle sign up
if (signUpSubmit) {
    signUpSubmit.addEventListener('click', () => {
        const name = document.getElementById('signUpName').value;
        const email = document.getElementById('signUpEmail').value;
        const password = document.getElementById('signUpPassword').value;
        
        if (name && email && password) {
            const user = {
                name: name,
                email: email,
                trips: 0,
                streak: 0
            };
            
            localStorage.setItem('commuteUser', JSON.stringify(user));
            displayUserInfo(user);
            authModal.classList.remove('active');
            
            // Clear form
            document.getElementById('signUpName').value = '';
            document.getElementById('signUpEmail').value = '';
            document.getElementById('signUpPassword').value = '';
            
            showNotification('Account created successfully!');
        }
    });
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('commuteUser');
    authSection.innerHTML = '<button class="btn btn-primary" id="signInBtn">Sign In</button>';
    
    // Re-attach event listener
    const newSignInBtn = document.getElementById('signInBtn');
    newSignInBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        showSignInForm();
    });
    
    showNotification('Successfully logged out!');
}

// ========================= THEME TOGGLE =========================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = document.querySelector('.theme-icon');

// Check saved theme
function checkTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
}

// Toggle theme
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeIcon.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.textContent = '🌙';
        }
    });
}

// ========================= MOBILE MENU =========================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });
}

// ========================= ROUTE SELECTION =========================
const routeButtons = document.querySelectorAll('.route-select');

routeButtons.forEach(button => {
    button.addEventListener('click', function() {
        const routeId = this.getAttribute('data-route');
        
        // Remove selected class from all buttons
        routeButtons.forEach(btn => {
            btn.classList.remove('selected');
            btn.textContent = btn.getAttribute('data-original');
        });
        
        // Add selected class to clicked button
        this.classList.add('selected');
        this.textContent = '✓ Selected';
        
        // Save selected route
        localStorage.setItem('selectedRoute', routeId);
        
        showNotification(`Route ${routeId} selected!`);
    });
});

// Check for saved route selection
function checkSelectedRoute() {
    const selectedRoute = localStorage.getItem('selectedRoute');
    if (selectedRoute) {
        const button = document.querySelector(`[data-route="${selectedRoute}"]`);
        if (button) {
            button.classList.add('selected');
            button.textContent = '✓ Selected';
        }
    }
}

// ========================= NOTIFICATIONS =========================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'toast-notification';
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: var(--primary);
        color: #000;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 20px rgba(57, 255, 20, 0.4);
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================= SMOOTH SCROLL =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================= SEARCH FUNCTIONALITY =========================
const routeSearch = document.getElementById('routeSearch');
if (routeSearch) {
    routeSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const routeCards = document.querySelectorAll('.route-card');
        
        routeCards.forEach(card => {
            const routeName = card.getAttribute('data-route-name').toLowerCase();
            if (routeName.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ========================= FILTER FUNCTIONALITY =========================
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        const routeCards = document.querySelectorAll('.route-card');
        
        routeCards.forEach(card => {
            const stress = card.getAttribute('data-stress');
            const time = parseInt(card.getAttribute('data-time'));
            const cost = parseInt(card.getAttribute('data-cost'));
            
            if (filter === 'all') {
                card.style.display = 'block';
            } else if (filter === 'low-stress' && stress === 'low') {
                card.style.display = 'block';
            } else if (filter === 'fast' && time <= 35) {
                card.style.display = 'block';
            } else if (filter === 'cheap' && cost <= 40) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========================= COMPARE ROUTES =========================
const routeCheckboxes = document.querySelectorAll('.route-checkbox');
const compareBtn = document.getElementById('compareBtn');
const compareModal = document.getElementById('compareModal');
const compareModalClose = document.getElementById('compareModalClose');
const compareContainer = document.getElementById('compareContainer');

let selectedRoutes = [];

routeCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const routeId = this.getAttribute('data-route-id');
        
        if (this.checked) {
            selectedRoutes.push(routeId);
        } else {
            selectedRoutes = selectedRoutes.filter(id => id !== routeId);
        }
        
        // Update compare button
        if (compareBtn) {
            compareBtn.textContent = `Compare Selected (${selectedRoutes.length})`;
            compareBtn.disabled = selectedRoutes.length < 2;
        }
    });
});

if (compareBtn) {
    compareBtn.addEventListener('click', () => {
        if (selectedRoutes.length >= 2) {
            showComparisonModal();
        }
    });
}

if (compareModalClose) {
    compareModalClose.addEventListener('click', () => {
        compareModal.classList.remove('active');
    });
}

function showComparisonModal() {
    const routeData = {
        'A': { name: 'Vaishali ➜ Rajiv Chowk', time: 32, cost: 40, line: 'Blue', stress: 'Low' },
        'B': { name: 'Kaushambi ➜ Connaught Place', time: 35, cost: 50, line: 'Blue + Yellow', stress: 'Medium' },
        'C': { name: 'Indirapuram ➜ New Delhi', time: 41, cost: 25, line: 'Bus + Metro', stress: 'High' },
        'D': { name: 'Anand Vihar ➜ Kashmere Gate', time: 28, cost: 35, line: 'Blue', stress: 'Low' },
        'E': { name: 'Dilshad Garden ➜ Central Secretariat', time: 45, cost: 55, line: 'Red + Yellow', stress: 'Medium' },
        'F': { name: 'Raj Bagh ➜ Dwarka Sector 21', time: 52, cost: 60, line: 'Blue + Orange', stress: 'High' }
    };
    
    let html = '<table class="compare-table"><thead><tr><th>Metric</th>';
    
    selectedRoutes.forEach(routeId => {
        html += `<th>Route ${routeId}</th>`;
    });
    
    html += '</tr></thead><tbody>';
    
    // Route Name
    html += '<tr><td><strong>Route</strong></td>';
    selectedRoutes.forEach(routeId => {
        html += `<td>${routeData[routeId].name}</td>`;
    });
    html += '</tr>';
    
    // Time
    html += '<tr><td><strong>⏱ Time</strong></td>';
    const minTime = Math.min(...selectedRoutes.map(id => routeData[id].time));
    selectedRoutes.forEach(routeId => {
        const isWinner = routeData[routeId].time === minTime;
        html += `<td class="${isWinner ? 'compare-winner' : ''}">${routeData[routeId].time} min ${isWinner ? '✓' : ''}</td>`;
    });
    html += '</tr>';
    
    // Cost
    html += '<tr><td><strong>💰 Cost</strong></td>';
    const minCost = Math.min(...selectedRoutes.map(id => routeData[id].cost));
    selectedRoutes.forEach(routeId => {
        const isWinner = routeData[routeId].cost === minCost;
        html += `<td class="${isWinner ? 'compare-winner' : ''}">₹${routeData[routeId].cost} ${isWinner ? '✓' : ''}</td>`;
    });
    html += '</tr>';
    
    // Line
    html += '<tr><td><strong>🚇 Line</strong></td>';
    selectedRoutes.forEach(routeId => {
        html += `<td>${routeData[routeId].line}</td>`;
    });
    html += '</tr>';
    
    // Stress
    html += '<tr><td><strong>😌 Stress Level</strong></td>';
    selectedRoutes.forEach(routeId => {
        html += `<td>${routeData[routeId].stress}</td>`;
    });
    html += '</tr>';
    
    html += '</tbody></table>';
    
    compareContainer.innerHTML = html;
    compareModal.classList.add('active');
}

// ========================= FAQ ACCORDION =========================
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all items
        faqItems.forEach(i => i.classList.remove('active'));
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// FAQ Search
const faqSearch = document.getElementById('faqSearch');
if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                if (searchTerm.length > 0) {
                    item.classList.add('active');
                }
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// ========================= TOUR GUIDE =========================
const tourOverlay = document.getElementById('tourOverlay');
const tourSpotlight = document.getElementById('tourSpotlight');
const tourTooltip = document.getElementById('tourTooltip');
const tourTitle = document.getElementById('tourTitle');
const tourDescription = document.getElementById('tourDescription');
const tourNext = document.getElementById('tourNext');
const tourSkip = document.getElementById('tourSkip');

let currentTourStep = 0;
const tourSteps = [
    {
        element: '.search-input',
        title: 'Search Routes',
        description: 'Type any station name to quickly find routes. Try searching for "Vaishali" or "Rajiv Chowk"!'
    },
    {
        element: '.filter-btn',
        title: 'Filter Options',
        description: 'Use these filters to find routes by stress level, speed, or cost. Click "Low Stress" to see the most comfortable routes.'
    },
    {
        element: '.route-checkbox',
        title: 'Select Routes to Compare',
        description: 'Check the boxes on multiple routes to compare them side-by-side. Select at least 2 routes to enable the compare button.'
    },
    {
        element: '.compare-btn',
        title: 'Compare Routes',
        description: 'Once you\'ve selected routes, click here to see a detailed comparison of time, cost, and comfort levels.'
    },
    {
        element: '.route-btn',
        title: 'Select Your Route',
        description: 'Click this button to save your preferred route. Your selection will be remembered for future visits!'
    }
];

function startTour() {
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour && window.location.pathname.includes('routes.html')) {
        currentTourStep = 0;
        showTourStep();
    }
}

function showTourStep() {
    if (currentTourStep >= tourSteps.length) {
        endTour();
        return;
    }
    
    const step = tourSteps[currentTourStep];
    const element = document.querySelector(step.element);
    
    if (!element) {
        currentTourStep++;
        showTourStep();
        return;
    }
    
    const rect = element.getBoundingClientRect();
    
    // Position spotlight
    tourSpotlight.style.top = `${rect.top - 10}px`;
    tourSpotlight.style.left = `${rect.left - 10}px`;
    tourSpotlight.style.width = `${rect.width + 20}px`;
    tourSpotlight.style.height = `${rect.height + 20}px`;
    
    // Position tooltip
    const tooltipTop = rect.bottom + 20;
    const tooltipLeft = Math.max(20, Math.min(window.innerWidth - 420, rect.left));
    
    tourTooltip.style.top = `${tooltipTop}px`;
    tourTooltip.style.left = `${tooltipLeft}px`;
    
    // Update content
    tourTitle.textContent = step.title;
    tourDescription.textContent = step.description;
    
    if (currentTourStep === tourSteps.length - 1) {
        tourNext.textContent = 'Finish';
    } else {
        tourNext.textContent = 'Next';
    }
    
    tourOverlay.classList.add('active');
}

function endTour() {
    tourOverlay.classList.remove('active');
    localStorage.setItem('hasSeenTour', 'true');
}

if (tourNext) {
    tourNext.addEventListener('click', () => {
        currentTourStep++;
        showTourStep();
    });
}

if (tourSkip) {
    tourSkip.addEventListener('click', () => {
        endTour();
    });
}

// Close tour on overlay click
if (tourOverlay) {
    tourOverlay.addEventListener('click', (e) => {
        if (e.target === tourOverlay) {
            endTour();
        }
    });
}

// ========================= INIT =========================
checkAuth();
checkTheme();
checkSelectedRoute();
startTour();

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.stat-card, .route-card, .notification, .user-card, .feedback-card, .feature-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Add fadeInUp animation
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInUpStyle);