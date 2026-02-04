// ==================== USER MANAGEMENT ====================

let currentUser = null;
let messages = [];
let conversations = [];
let activeConversation = null;
let allChats = {};
let registeredUsers = [];
let typingTimeout = null;

// Initialize registered users from localStorage
function initializeRegisteredUsers() {
    const stored = localStorage.getItem('registeredUsers');
    if (stored) {
        registeredUsers = JSON.parse(stored);
    } else {
        // Default registered users
        registeredUsers = [
            { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', avatar: 'https://i.pravatar.cc/150?img=1', password: 'pass123', lastSeen: new Date(), online: true, status: 'Available' },
            { id: 2, name: 'John Smith', email: 'john@example.com', avatar: 'https://i.pravatar.cc/150?img=3', password: 'pass123', lastSeen: new Date(Date.now() - 3600000), online: false, status: 'Away' },
            { id: 3, name: 'Emma Wilson', email: 'emma@example.com', avatar: 'https://i.pravatar.cc/150?img=5', password: 'pass123', lastSeen: new Date(), online: true, status: 'Online' },
            { id: 4, name: 'Design Team', email: 'design@example.com', avatar: 'https://i.pravatar.cc/150?img=7', password: 'pass123', lastSeen: new Date(Date.now() - 86400000), online: false, status: 'Offline' },
            { id: 5, name: 'Alex Brown', email: 'alex@example.com', avatar: 'https://i.pravatar.cc/150?img=10', password: 'pass123', lastSeen: new Date(), online: true, status: 'Available' },
        ];
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    }
}

// Load chat messages from localStorage
function loadChatMessages(conversationId) {
    const stored = localStorage.getItem(`chat_${currentUser.id}_${conversationId}`);
    return stored ? JSON.parse(stored) : [];
}

// Save chat messages to localStorage
function saveChatMessages(conversationId, msgs) {
    localStorage.setItem(`chat_${currentUser.id}_${conversationId}`, JSON.stringify(msgs));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeRegisteredUsers();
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
    document.getElementById('signupPage')?.classList.remove('active');
    document.getElementById('dashboard')?.classList.remove('active');
    document.body.classList.remove('dashboard-mode');
}

function showSignupPage() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('signupPage')?.classList.add('active');
    document.getElementById('dashboard')?.classList.remove('active');
    document.body.classList.remove('dashboard-mode');
}

function showDashboard() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('signupPage')?.classList.remove('active');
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
        document.getElementById('authTitle').textContent = 'Welcome Back';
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
        
        // Check if user exists in registered users
        const user = registeredUsers.find(u => u.email === email && u.password === password);
        if (user) {
            // Update user online status
            user.online = true;
            user.lastSeen = new Date();
            localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
            
            currentUser = {
                id: user.id,
                email: user.email,
                name: user.name,
                avatar: user.avatar
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showDashboard();
            initializeDashboard();
            loginForm.reset();
        } else {
            document.getElementById('emailError').textContent = 'Invalid email or password';
        }
    });
}

// ==================== SIGNUP ====================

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
        
        // Check if user already exists
        if (registeredUsers.some(u => u.email === email)) {
            alert('Email already registered');
            return;
        }
        
        // Create new user
        const newUser = {
            id: Math.max(...registeredUsers.map(u => u.id)) + 1,
            name: name,
            email: email,
            password: password,
            avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
            lastSeen: new Date(),
            online: true,
            status: 'Available'
        };
        
        registeredUsers.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        
        currentUser = {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            avatar: newUser.avatar
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showDashboard();
        initializeDashboard();
        signupFormInline.reset();
    });
}

// ==================== LOGOUT ====================

function logout(event) {
    if (event) event.preventDefault();
    
    // Update user as offline
    const user = registeredUsers.find(u => u.id === currentUser.id);
    if (user) {
        user.online = false;
        user.lastSeen = new Date();
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    }
    
    localStorage.removeItem('currentUser');
    currentUser = null;
    messages = [];
    conversations = [];
    activeConversation = null;
    showLoginPage();
    
    const form = document.getElementById('loginForm');
    if (form) form.reset();
}

// ==================== DASHBOARD INITIALIZATION ====================

function initializeDashboard() {
    if (!currentUser) return;
    
    // Update user info
    const userNameEl = document.getElementById('userName');
    const userAvatarEl = document.getElementById('userAvatar');
    if (userNameEl) userNameEl.textContent = currentUser.name;
    if (userAvatarEl) userAvatarEl.src = currentUser.avatar;
    
    // Initialize conversations with all registered users except current user
    conversations = registeredUsers
        .filter(u => u.id !== currentUser.id)
        .map((u, idx) => ({
            id: u.id,
            name: u.name,
            avatar: u.avatar,
            lastMessage: loadChatMessages(u.id).slice(-1)[0]?.text || 'No messages yet',
            time: getTimeString(u.lastSeen),
            online: u.online,
            userId: u.id,
            status: u.status
        }));
    
    loadConversations();
    
    // Load initial chat messages if a conversation is already selected
    if (activeConversation) {
        loadChatHistory(activeConversation.id);
    }
}

function getTimeString(date) {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now - new Date(date);
    
    if (diff < 60000) return 'now';
    if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago';
    if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago';
    if (diff < 604800000) {
        const days = Math.floor(diff / 86400000);
        return days === 1 ? 'Yesterday' : days + 'd ago';
    }
    return new Date(date).toLocaleDateString();
}

function loadConversations() {
    const list = document.getElementById('conversationsList');
    if (!list) return;
    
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
    const chatName = document.getElementById('chatName');
    const chatStatus = document.getElementById('chatStatus');
    if (chatName) chatName.textContent = conversation.name;
    if (chatStatus) {
        chatStatus.textContent = conversation.online ? '🟢 Online' : '⚪ Offline';
    }
    
    loadChatHistory(conversation.id);
}

function loadChatHistory(conversationId) {
    messages = loadChatMessages(conversationId);
    
    const container = document.getElementById('messagesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (messages.length === 0) {
        const conv = conversations.find(c => c.id === conversationId);
        container.innerHTML = `
            <div class="message-date-separator">
                <span>Start of Conversation with ${escapeHtml(conv?.name || 'User')}</span>
            </div>
        `;
    } else {
        messages.forEach(msg => {
            addMessageToDOM(msg.type, msg.text, msg.timestamp);
        });
    }
    
    container.scrollTop = container.scrollHeight;
}

function addMessageToDOM(type, text, timestamp) {
    const container = document.getElementById('messagesContainer');
    if (!container) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const time = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <p>${escapeHtml(text)}</p>
        <span>${time}</span>
    `;
    
    container.appendChild(messageDiv);
}

function searchConversations(query) {
    if (!query.trim()) {
        conversations = registeredUsers
            .filter(u => u.id !== currentUser.id)
            .map((u, idx) => ({
                id: u.id,
                name: u.name,
                avatar: u.avatar,
                lastMessage: loadChatMessages(u.id).slice(-1)[0]?.text || 'No messages yet',
                time: getTimeString(u.lastSeen),
                online: u.online,
                userId: u.id
            }));
    } else {
        conversations = registeredUsers
            .filter(u => u.id !== currentUser.id && u.name.toLowerCase().includes(query.toLowerCase()))
            .map((u, idx) => ({
                id: u.id,
                name: u.name,
                avatar: u.avatar,
                lastMessage: loadChatMessages(u.id).slice(-1)[0]?.text || 'No messages yet',
                time: getTimeString(u.lastSeen),
                online: u.online,
                userId: u.id
            }));
    }
    
    loadConversations();
}

function switchTab(tab, button) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
}

function newConversation() {
    alert('Add contact feature coming soon!');
}

// ==================== MESSAGING ====================

function sendMessage(event) {
    event?.preventDefault();
    
    if (!activeConversation) {
        alert('Please select a conversation first');
        return;
    }
    
    const input = document.getElementById('messageInput');
    const container = document.getElementById('messagesContainer');
    
    if (!input || !container) return;
    
    const text = input.value.trim();
    if (!text) return;
    
    // Add message to chat
    const timestamp = new Date();
    const messageObj = { type: 'own', text, timestamp };
    
    messages.push(messageObj);
    saveChatMessages(activeConversation.id, messages);
    
    addMessageToDOM('own', text, timestamp);
    input.value = '';
    input.focus();
    
    // Update conversation list
    const conv = conversations.find(c => c.id === activeConversation.id);
    if (conv) {
        conv.lastMessage = text;
        conv.time = 'now';
    }
    loadConversations();
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
    
    // Show typing indicator
    showTypingIndicator();
    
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
            'Perfect timing!',
            'I couldn\'t agree more',
            'That\'s awesome!',
            'Cool, let me know more',
            'Sounds interesting!',
            'Got it, thanks!'
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        const respTimestamp = new Date();
        
        const messageObj = { type: 'other', text: response, timestamp: respTimestamp };
        messages.push(messageObj);
        saveChatMessages(activeConversation.id, messages);
        
        hideTypingIndicator();
        addMessageToDOM('other', response, respTimestamp);
        
        // Update conversation list
        if (conv) {
            conv.lastMessage = response;
            conv.time = 'now';
        }
        loadConversations();
        
        container.scrollTop = container.scrollHeight;
    }, 800 + Math.random() * 1500);
}

function showTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.style.display = 'flex';
        document.getElementById('messagesContainer').scrollTop = document.getElementById('messagesContainer').scrollHeight;
    }
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.style.display = 'none';
    }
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
