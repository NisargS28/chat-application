// ==================== USER MANAGEMENT ====================

let currentUser = null;
let messages = [];
let conversations = [];
let activeConversation = null;

// Mock conversations data
const mockConversations = [
    { id: 1, name: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=1', lastMessage: 'That sounds great!', time: '2:30 PM', online: true },
    { id: 2, name: 'John', avatar: 'https://i.pravatar.cc/150?img=3', lastMessage: 'See you tomorrow', time: 'Yesterday', online: false },
    { id: 3, name: 'Emma', avatar: 'https://i.pravatar.cc/150?img=5', lastMessage: 'Thanks for the help!', time: 'Mon', online: true },
    { id: 4, name: 'Design Team', avatar: 'https://i.pravatar.cc/150?img=7', lastMessage: 'New designs are ready', time: 'Fri', online: false },
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
        initializeDashboard();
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

function toggleAuthMode(mode) {
    const loginBox = document.querySelector('.login-box');
    const signupBox = document.getElementById('signupBoxInline');
    const loginToggleBtns = document.querySelectorAll('.login-section .toggle-btn');
    const signupToggleBtns = document.querySelectorAll('#signupBoxInline .toggle-btn');
    
    if (mode === 'login') {
        if (loginBox) loginBox.style.display = 'block';
        if (signupBox) signupBox.style.display = 'none';
        loginToggleBtns?.forEach(btn => btn.classList.toggle('active'));
        signupToggleBtns?.forEach(btn => btn.classList.toggle('active'));
    } else if (mode === 'signup') {
        if (loginBox) loginBox.style.display = 'none';
        if (signupBox) signupBox.style.display = 'block';
        loginToggleBtns?.forEach(btn => btn.classList.toggle('active'));
        signupToggleBtns?.forEach(btn => btn.classList.toggle('active'));
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = event.target.closest('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function toggleSignupPassword() {
    const passwordInput = document.getElementById('signupPassword');
    const toggleBtn = event.target.closest('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function toggleSignupConfirm() {
    const confirmInput = document.getElementById('signupConfirm');
    const toggleBtn = event.target.closest('.toggle-password');
    
    if (confirmInput.type === 'password') {
        confirmInput.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        confirmInput.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function toggleInlineSignupPassword() {
    const passwordInput = document.getElementById('signupPasswordInline');
    const toggleBtn = event.target.closest('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function toggleInlineSignupConfirm() {
    const confirmInput = document.getElementById('signupConfirmInline');
    const toggleBtn = event.target.closest('.toggle-password');
    
    if (confirmInput.type === 'password') {
        confirmInput.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        confirmInput.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    dropdown?.classList.toggle('show');
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar?.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown && !e.target.closest('.menu-btn')) {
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

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearErrors();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        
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
        
        currentUser = {
            id: Date.now(),
            email: email,
            name: email.split('@')[0],
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showDashboard();
        initializeDashboard();
        loginForm.reset();
    });
}

// ==================== SIGNUP ====================

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirm = document.getElementById('signupConfirm').value;
        
        if (!name) {
            alert('Name is required');
            return;
        }
        if (!email || !validateEmail(email)) {
            alert('Please enter a valid email');
            return;
        }
        if (password.length < 8) {
            alert('Password must be at least 8 characters');
            return;
        }
        if (password !== confirm) {
            alert('Passwords do not match');
            return;
        }
        
        currentUser = {
            id: Date.now(),
            email: email,
            name: name,
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showDashboard();
        initializeDashboard();
        signupForm.reset();
    });
}

// Inline signup form submission
const signupFormInline = document.getElementById('signupFormInline');
if (signupFormInline) {
    signupFormInline.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signupNameInline').value.trim();
        const email = document.getElementById('signupEmailInline').value.trim();
        const password = document.getElementById('signupPasswordInline').value;
        const confirm = document.getElementById('signupConfirmInline').value;
        
        if (!name) {
            alert('Name is required');
            return;
        }
        if (!email || !validateEmail(email)) {
            alert('Please enter a valid email');
            return;
        }
        if (password.length < 8) {
            alert('Password must be at least 8 characters');
            return;
        }
        if (password !== confirm) {
            alert('Passwords do not match');
            return;
        }
        
        currentUser = {
            id: Date.now(),
            email: email,
            name: name,
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showDashboard();
        initializeDashboard();
        signupFormInline.reset();
    });
}

// ==================== LOGOUT ====================

function logout(event) {
    event.preventDefault();
    localStorage.removeItem('currentUser');
    currentUser = null;
    messages = [];
    conversations = [];
    activeConversation = null;
    showLoginPage();
    
    if (document.getElementById('loginForm')) {
        document.getElementById('loginForm').reset();
    }
    if (document.getElementById('signupForm')) {
        document.getElementById('signupForm').reset();
    }
}

// ==================== DASHBOARD INITIALIZATION ====================

function initializeDashboard() {
    if (!currentUser) return;
    
    // Update user info
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userAvatar').src = currentUser.avatar;
    
    // Initialize conversations
    conversations = [...mockConversations];
    loadConversations();
}

function loadConversations() {
    const list = document.getElementById('conversationsList');
    list.innerHTML = '';
    
    conversations.forEach(conv => {
        const item = document.createElement('div');
        item.className = 'conversation-item';
        if (activeConversation?.id === conv.id) {
            item.classList.add('active');
        }
        
        item.innerHTML = `
            <img src="${conv.avatar}" alt="${conv.name}" class="conversation-avatar">
            <div class="conversation-info">
                <h4>${escapeHtml(conv.name)}</h4>
                <p>${escapeHtml(conv.lastMessage)}</p>
            </div>
            <span class="conversation-time">${conv.time}</span>
        `;
        
        item.onclick = () => selectConversation(conv);
        list.appendChild(item);
    });
}

function selectConversation(conversation) {
    activeConversation = conversation;
    loadConversations();
    
    // Update chat header
    document.getElementById('chatName').textContent = conversation.name;
    document.getElementById('chatStatus').textContent = conversation.online ? 'Online' : 'Offline';
    
    // Clear messages and load conversation messages
    const container = document.getElementById('messagesContainer');
    container.innerHTML = '';
    messages = [];
    
    // Add welcome message
    addMessage('other', `Hey! 👋 This is the start of your conversation with ${conversation.name}`);
}

function searchConversations(query) {
    const filtered = mockConversations.filter(c => 
        c.name.toLowerCase().includes(query.toLowerCase())
    );
    
    conversations = filtered.length > 0 ? filtered : mockConversations;
    loadConversations();
}

function switchTab(tab, button) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
}

function newConversation() {
    alert('New conversation feature coming soon!');
}

// ==================== MESSAGING ====================

function sendMessage(event) {
    event?.preventDefault();
    const input = document.getElementById('messageInput');
    const container = document.getElementById('messagesContainer');
    
    if (!input || !container) return;
    
    const text = input.value.trim();
    if (!text) return;
    
    addMessage('own', text);
    input.value = '';
    
    // Simulate response
    setTimeout(() => {
        const responses = [
            'That sounds great! 😊',
            'I agree with you completely',
            'Definitely! Let\'s do it',
            'Let me think about that...',
            'You\'re absolutely right!',
            'I like that idea 💡',
            'Thanks for sharing!',
            'Sounds good to me ✨',
            'Absolutely! 🎉',
            'Perfect timing!'
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        addMessage('other', response);
    }, 500 + Math.random() * 1500);
}

function addMessage(type, text) {
    const container = document.getElementById('messagesContainer');
    if (!container) return;
    
    // Remove empty state if exists
    const emptyState = container.querySelector('.empty-state');
    if (emptyState) emptyState.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <p>${escapeHtml(text)}</p>
        <span>${time}</span>
    `;
    
    container.appendChild(messageDiv);
    messages.push({ type, text, timestamp: now });
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// ==================== UTILITIES ====================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Allow sending message with Enter key
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.id === 'messageInput') {
        sendMessage();
    }
});
