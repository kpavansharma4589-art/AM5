// ===== BASIC AUTH SYSTEM (localStorage) =====

const Auth = {
    // Get all registered users
    getUsers() {
        return JSON.parse(localStorage.getItem('app_users') || '[]');
    },

    // Save users array
    saveUsers(users) {
        localStorage.setItem('app_users', JSON.stringify(users));
    },

    // Get current logged-in user
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('app_current_user') || 'null');
    },

    // Check if logged in
    isLoggedIn() {
        return !!this.getCurrentUser();
    },

    // Register a new user
    register({ fullName, email, password, phone }) {
        const users = this.getUsers();

        // Check if email already exists
        if (users.find(u => u.email === email.toLowerCase())) {
            return { success: false, message: 'An account with this email already exists' };
        }

        const newUser = {
            id: Date.now(),
            fullName: fullName.trim(),
            email: email.toLowerCase().trim(),
            password: password,
            phone: phone || '',
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveUsers(users);

        return { success: true, message: 'Account created successfully!' };
    },

    // Login
    login(email, password) {
        const users = this.getUsers();
        const user = users.find(
            u => u.email === email.toLowerCase().trim() && u.password === password
        );

        if (!user) {
            return { success: false, message: 'Invalid email or password' };
        }

        // Save current session (without password)
        const session = { ...user };
        delete session.password;
        localStorage.setItem('app_current_user', JSON.stringify(session));

        return { success: true, message: 'Login successful!' };
    },

    // Logout
    logout() {
        localStorage.removeItem('app_current_user');
        window.location.href = 'login.html';
    }
};

// ===== TOAST HELPER =====
function showToast(message, type = 'success') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== VALIDATION HELPERS =====
function showError(inputId, errorId, message) {
    document.getElementById(inputId).classList.add('error');
    const err = document.getElementById(errorId);
    err.textContent = message;
    err.classList.add('show');
}

function clearError(inputId, errorId) {
    document.getElementById(inputId).classList.remove('error');
    document.getElementById(errorId).classList.remove('show');
}

function clearAllErrors() {
    document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));
}

// ===== PASSWORD TOGGLE =====
function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁';
    }
}
