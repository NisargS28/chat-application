// ==================== USER MANAGEMENT ====================

let currentUser = null;
let messages = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    } else {
        showLoginPage();
    }
});

// ==================== PAGE NAVIGATION ====================

function showLoginPage() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('signupPage').classList.remove('active');
    document.getElementById('dashboard').classList.remove('active');
    document.body.classList.remove('dashboard-mode');
}

function showSignupPage() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('signupPage').classList.add('active');
    document.getElementById('dashboard').classList.remove('active');
    document.body.classList.remove('dashboard-mode');
}

function showDashboard() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('signupPage').classList.remove('active');
    document.getElementById('dashboard').classList.add('active');
    document.body.classList.add('dashboard-mode');
}

// ==================== TOGGLE FUNCTIONS ====================

function toggleSignup(event) {
    event.preventDefault();
    const loginPage = document.getElementById('loginPage');
    const signupPage = document.getElementById('signupPage');
    
    if (loginPage.classList.contains('active')) {
        showSignupPage();
    } else {
        showLoginPage();
    }
    clearErrors();
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = event.target.closest('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const userMenu = document.querySelector('.user-menu');
    const dropdown = document.getElementById('userDropdown');
    if (dropdown && !userMenu?.contains(e.target)) {
        dropdown.classList.remove('show');
    }
});

// ==================== FORM VALIDATION ====================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

// ==================== LOGIN ====================

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Validation
    if (!email) {
        document.getElementById('emailError').textContent = 'Email is required';
        return;
    }
    if (!validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        return;
    }
    if (!password) {
        document.getElementById('passwordError').textContent = 'Password is required';
        return;
    }
    if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
        return;
    }
    
    // Mock login (in production, make API call)
    currentUser = {
        id: Date.now(),
        email: email,
        name: email.split('@')[0]
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showDashboard();
    document.getElementById('loginForm').reset();
});

// ==================== SIGNUP ====================

document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    
    // Validation
    if (!name) {
        document.querySelector('[for="signupName"]').nextElementSibling.textContent = 'Name is required';
        return;
    }
    if (!email) {
        document.querySelector('[for="signupEmail"]').nextElementSibling.textContent = 'Email is required';
        return;
    }
    if (!validateEmail(email)) {
        document.querySelector('[for="signupEmail"]').nextElementSibling.textContent = 'Please enter a valid email';
        return;
    }
    if (!password || password.length < 8) {
        document.querySelector('[for="signupPassword"]').nextElementSibling.textContent = 'Password must be at least 8 characters';
        return;
    }
    if (password !== confirm) {
        document.querySelector('[for="signupConfirm"]').nextElementSibling.textContent = 'Passwords do not match';
        return;
    }
    
    // Mock signup (in production, make API call)
    currentUser = {
        id: Date.now(),
        email: email,
        name: name
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showDashboard();
    document.getElementById('signupForm').reset();
});

// ==================== LOGOUT ====================

function logout(event) {
    event.preventDefault();
    localStorage.removeItem('currentUser');
    currentUser = null;
    messages = [];
    showLoginPage();
    
    // Clear forms
    document.getElementById('loginForm').reset();
    document.getElementById('signupForm').reset();
    document.getElementById('messagesContainer').innerHTML = '<div class="message other"><p>Start a new conversation</p></div>';
}

// ==================== MESSAGING ====================

function sendMessage(event) {
    event?.preventDefault();
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    // Add message to DOM
    const messagesContainer = document.getElementById('messagesContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message own';
    messageDiv.innerHTML = `
        <p>${escapeHtml(text)}</p>
        <span>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    `;
    messagesContainer.appendChild(messageDiv);
    
    // Store message
    messages.push({
        type: 'own',
        text: text,
        timestamp: new Date()
    });
    
    // Clear input
    input.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate response
    setTimeout(() => {
        const responses = [
            'That sounds great!',
            'I agree with you',
            'Definitely!',
            'Let me think about that',
            'You\'re right!',
            'I like that idea',
            'Thanks for sharing',
            'Sounds good to me'
        ];
        
        const responseDiv = document.createElement('div');
        responseDiv.className = 'message other';
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        responseDiv.innerHTML = `
            <p>${randomResponse}</p>
            <span>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        messagesContainer.appendChild(responseDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        messages.push({
            type: 'other',
            text: randomResponse,
            timestamp: new Date()
        });
    }, 500);
}

// Allow sending with Enter key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        sendMessage();
    }
});

// ==================== UTILITIES ====================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
        }
    });
});
