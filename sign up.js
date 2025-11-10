// Backend API Service
class BackendAPI {
    constructor() {
        this.baseURL = 'https://api.techhub.com';
        this.token = localStorage.getItem('authToken');
    }

    // Simulate network delay
    async delay(ms = 1000) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Check if email exists
    async checkEmail(email) {
        await this.delay(500);
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const exists = users.some(user => user.email === email);
        return { exists };
    }

    // Check if username exists
    async checkUsername(username) {
        await this.delay(500);
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const exists = users.some(user => user.username === username);
        return { exists };
    }

    // Register new user
    async register(userData) {
        await this.delay(1500);
        
        try {
            // Get existing users
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Check if user already exists
            if (users.some(u => u.email === userData.email)) {
                throw new Error('Email already registered');
            }
            
            if (users.some(u => u.username === userData.username)) {
                throw new Error('Username already taken');
            }
            
            // Hash password (in real app, this would be done on backend)
            const hashedPassword = await this.hashPassword(userData.password);
            
            // Generate verification code
            const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
            
            // Create new user
            const newUser = {
                id: Date.now(),
                ...userData,
                password: hashedPassword,
                verificationCode,
                verificationCodeExpires: Date.now() + 10 * 60 * 1000, // 10 minutes
                isVerified: false,
                createdAt: new Date().toISOString()
            };
            
            // Save user
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Store verification code separately
            const verificationCodes = JSON.parse(localStorage.getItem('verificationCodes') || '{}');
            verificationCodes[newUser.email] = verificationCode;
            localStorage.setItem('verificationCodes', JSON.stringify(verificationCodes));
            
            // Simulate sending email
            console.log(`Verification code for ${newUser.email}: ${verificationCode}`);
            
            return {
                success: true,
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    username: newUser.username,
                    firstName: newUser.firstName
                },
                message: 'Registration successful. Please check your email for verification code.'
            };
            
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Verify email
    async verifyEmail(email, code) {
        await this.delay(1000);
        
        try {
            const verificationCodes = JSON.parse(localStorage.getItem('verificationCodes') || '{}');
            const storedCode = verificationCodes[email];
            
            if (!storedCode || storedCode !== code) {
                throw new Error('Invalid verification code');
            }
            
            // Update user verification status
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const userIndex = users.findIndex(u => u.email === email);
            
            if (userIndex === -1) {
                throw new Error('User not found');
            }
            
            users[userIndex].isVerified = true;
            users[userIndex].verificationCode = null;
            users[userIndex].verificationCodeExpires = null;
            
            localStorage.setItem('users', JSON.stringify(users));
            
            // Remove verification code
            delete verificationCodes[email];
            localStorage.setItem('verificationCodes', JSON.stringify(verificationCodes));
            
            return {
                success: true,
                message: 'Email verified successfully'
            };
            
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Resend verification code
    async resendVerificationCode(email) {
        await this.delay(1000);
        
        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email);
            
            if (!user) {
                throw new Error('User not found');
            }
            
            if (user.isVerified) {
                throw new Error('Email already verified');
            }
            
            // Generate new code
            const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
            
            // Update user
            user.verificationCode = verificationCode;
            user.verificationCodeExpires = Date.now() + 10 * 60 * 1000;
            
            localStorage.setItem('users', JSON.stringify(users));
            
            // Store verification code
            const verificationCodes = JSON.parse(localStorage.getItem('verificationCodes') || '{}');
            verificationCodes[email] = verificationCode;
            localStorage.setItem('verificationCodes', JSON.stringify(verificationCodes));
            
            console.log(`New verification code for ${email}: ${verificationCode}`);
            
            return {
                success: true,
                message: 'Verification code sent successfully'
            };
            
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Social signup
    async socialSignup(provider, userData) {
        await this.delay(1500);
        
        try {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Check if user already exists with this email
            const existingUser = users.find(u => u.email === userData.email);
            if (existingUser) {
                // Link social account to existing user
                existingUser.provider = provider;
                existingUser.providerId = userData.providerId;
                existingUser.isVerified = true; // Social accounts are pre-verified
                localStorage.setItem('users', JSON.stringify(users));
                
                return {
                    success: true,
                    user: {
                        id: existingUser.id,
                        email: existingUser.email,
                        username: existingUser.username
                    },
                    message: 'Social account linked successfully'
                };
            }
            
            // Create new user with social provider
            const newUser = {
                id: Date.now(),
                ...userData,
                provider,
                providerId: userData.providerId,
                isVerified: true,
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            return {
                success: true,
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    username: newUser.username
                },
                message: 'Account created successfully with social provider'
            };
            
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    // Simple password hashing (in real app, use bcrypt)
    async hashPassword(password) {
        // This is a simple hash for demonstration
        // In production, use proper hashing like bcrypt
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return btoa(hash.toString());
    }
}

// Form Controller
class SignupController {
    constructor() {
        this.api = new BackendAPI();
        this.form = document.getElementById('signupForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.currentEmail = '';
        this.resendTimer = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupCodeInputs();
    }

    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        
        // Real-time validation
        document.getElementById('email').addEventListener('blur', this.validateEmail.bind(this));
        document.getElementById('username').addEventListener('blur', this.validateUsername.bind(this));
        document.getElementById('password').addEventListener('input', this.checkPasswordStrength.bind(this));
        document.getElementById('confirmPassword').addEventListener('blur', this.validatePasswordMatch.bind(this));
        
        // Prevent form resubmission
        if (window.history.replaceState) {
            window.history.replaceState(null, null, window.location.href);
        }
    }

    setupCodeInputs() {
        const codeInputs = document.querySelectorAll('.code-input');
        
        codeInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                if (e.target.value.length === 1) {
                    if (index < codeInputs.length - 1) {
                        codeInputs[index + 1].focus();
                    }
                }
            });
            
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
                    codeInputs[index - 1].focus();
                }
            });
            
            // Only allow numbers
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
            });
        });
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }

        this.setLoadingState(true);
        
        try {
            const formData = this.getFormData();
            const response = await this.api.register(formData);
            
            if (response.success) {
                this.currentEmail = formData.email;
                this.showVerificationModal();
                this.showToast('success', 'Registration Successful', response.message);
            } else {
                this.showToast('error', 'Registration Failed', response.error);
            }
            
        } catch (error) {
            console.error('Registration error:', error);
            this.showToast('error', 'Network Error', 'Please try again later.');
        } finally {
            this.setLoadingState(false);
        }
    }

    getFormData() {
        return {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            username: document.getElementById('username').value.trim(),
            password: document.getElementById('password').value,
            phone: document.getElementById('phone').value.trim(),
            role: document.getElementById('role').value,
            terms: document.getElementById('terms').checked,
            newsletter: document.getElementById('newsletter').checked
        };
    }

    validateForm() {
        let isValid = true;
        
        // Reset errors
        this.form.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });

        // Validate required fields
        const requiredFields = this.form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.closest('.form-group').classList.add('error');
                isValid = false;
            }
        });

        // Validate email format
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            email.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate username
        const username = document.getElementById('username');
        if (username.value.length < 3 || username.value.length > 20) {
            username.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate password
        const password = document.getElementById('password');
        if (!this.isPasswordValid(password.value)) {
            password.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate password match
        const confirmPassword = document.getElementById('confirmPassword');
        if (password.value !== confirmPassword.value) {
            confirmPassword.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate terms
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            terms.closest('.form-group').classList.add('error');
            isValid = false;
        }

        return isValid;
    }

    async validateEmail() {
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email.value)) {
            email.closest('.form-group').classList.add('error');
            return false;
        }
        
        // Check if email exists (debounced)
        clearTimeout(this.emailCheckTimeout);
        this.emailCheckTimeout = setTimeout(async () => {
            try {
                const response = await this.api.checkEmail(email.value);
                if (response.exists) {
                    email.closest('.form-group').classList.add('error');
                    this.showToast('error', 'Email Already Registered', 'Please use a different email or sign in.');
                }
            } catch (error) {
                console.error('Email check error:', error);
            }
        }, 1000);
        
        return true;
    }

    async validateUsername() {
        const username = document.getElementById('username');
        
        if (username.value.length < 3 || username.value.length > 20) {
            username.closest('.form-group').classList.add('error');
            return false;
        }
        
        // Check if username exists (debounced)
        clearTimeout(this.usernameCheckTimeout);
        this.usernameCheckTimeout = setTimeout(async () => {
            try {
                const response = await this.api.checkUsername(username.value);
                if (response.exists) {
                    username.closest('.form-group').classList.add('error');
                    this.showToast('error', 'Username Taken', 'Please choose a different username.');
                }
            } catch (error) {
                console.error('Username check error:', error);
            }
        }, 1000);
        
        return true;
    }

    checkPasswordStrength() {
        const password = document.getElementById('password').value;
        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');
        
        // Check requirements
        const requirements = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        };
        
        // Update requirement indicators
        Object.keys(requirements).forEach(req => {
            const element = document.getElementById(`req-${req}`);
            const icon = element.querySelector('i');
            
            if (requirements[req]) {
                element.classList.add('valid');
                icon.className = 'fas fa-check';
            } else {
                element.classList.remove('valid');
                icon.className = 'fas fa-times';
            }
        });
        
        // Calculate strength
        const validRequirements = Object.values(requirements).filter(Boolean).length;
        let strength = 'weak';
        let strengthPercent = 0;
        
        if (validRequirements <= 2) {
            strength = 'weak';
            strengthPercent = 20;
        } else if (validRequirements <= 3) {
            strength = 'fair';
            strengthPercent = 40;
        } else if (validRequirements <= 4) {
            strength = 'good';
            strengthPercent = 60;
        } else {
            strength = 'strong';
            strengthPercent = 100;
        }
        
        // Update strength indicator
        strengthFill.className = `strength-fill ${strength}`;
        strengthFill.style.width = `${strengthPercent}%`;
        strengthText.textContent = `Password strength: ${strength}`;
    }

    isPasswordValid(password) {
        return password.length >= 8 &&
               /[A-Z]/.test(password) &&
               /[a-z]/.test(password) &&
               /[0-9]/.test(password) &&
               /[!@#$%^&*(),.?":{}|<>]/.test(password);
    }

    validatePasswordMatch() {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            confirmPassword.closest('.form-group').classList.add('error');
            return false;
        }
        
        return true;
    }

    setLoadingState(loading) {
        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoader = this.submitBtn.querySelector('.btn-loader');
        
        if (loading) {
            this.submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoader.style.display = 'flex';
        } else {
            this.submitBtn.disabled = false;
            btnText.style.display = 'block';
            btnLoader.style.display = 'none';
        }
    }

    showVerificationModal() {
        const modal = document.getElementById('verificationModal');
        modal.classList.add('active');
        
        // Focus on first input
        setTimeout(() => {
            document.querySelector('.code-input').focus();
        }, 300);
        
        // Start resend timer
        this.startResendTimer();
    }

    startResendTimer() {
        let timeLeft = 60;
        const resendBtn = document.querySelector('.resend-btn');
        const timer = document.getElementById('resendTimer');
        
        resendBtn.disabled = true;
        
        this.resendTimer = setInterval(() => {
            if (timeLeft > 0) {
                timer.textContent = `(${timeLeft}s)`;
                timeLeft--;
            } else {
                clearInterval(this.resendTimer);
                resendBtn.disabled = false;
                timer.textContent = '';
            }
        }, 1000);
    }

    showToast(type, title, message) {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconMap = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle'
        };
        
        toast.innerHTML = `
            <i class="fas ${iconMap[type]} toast-icon"></i>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        container.appendChild(toast);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            toast.remove();
        }, 5000);
    }
}

// Global Functions
function togglePasswordVisibility(fieldId) {
    const field = document.getElementById(fieldId);
    const button = field.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        field.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function closeVerificationModal() {
    const modal = document.getElementById('verificationModal');
    modal.classList.remove('active');
    
    // Clear code inputs
    document.querySelectorAll('.code-input').forEach(input => {
        input.value = '';
    });
    
    // Clear timer
    if (signupController.resendTimer) {
        clearInterval(signupController.resendTimer);
    }
}

async function verifyEmail() {
    const codeInputs = document.querySelectorAll('.code-input');
    const code = Array.from(codeInputs).map(input => input.value).join('');
    
    if (code.length !== 6) {
        signupController.showToast('error', 'Invalid Code', 'Please enter a 6-digit verification code.');
        return;
    }
    
    try {
        const response = await signupController.api.verifyEmail(signupController.currentEmail, code);
        
        if (response.success) {
            closeVerificationModal();
            document.querySelector('.signup-form').style.display = 'none';
            document.getElementById('successMessage').classList.add('show');
            signupController.showToast('success', 'Email Verified', 'Your account has been verified successfully!');
        } else {
            signupController.showToast('error', 'Verification Failed', response.error);
        }
    } catch (error) {
        console.error('Verification error:', error);
        signupController.showToast('error', 'Network Error', 'Please try again.');
    }
}

async function resendVerificationCode() {
    try {
        const response = await signupController.api.resendVerificationCode(signupController.currentEmail);
        
        if (response.success) {
            signupController.showToast('success', 'Code Sent', response.message);
            signupController.startResendTimer();
        } else {
            signupController.showToast('error', 'Failed to Send', response.error);
        }
    } catch (error) {
        console.error('Resend error:', error);
        signupController.showToast('error', 'Network Error', 'Please try again.');
    }
}

async function handleSocialSignup(provider) {
    signupController.showToast('info', 'Redirecting', `Connecting to ${provider}...`);
    
    // Simulate OAuth flow
    setTimeout(async () => {
        const mockUserData = {
            email: `user_${Date.now()}@example.com`,
            firstName: 'John',
            lastName: 'Doe',
            username: `user_${Date.now()}`,
            providerId: `${provider}_${Date.now()}`
        };
        
        try {
            const response = await signupController.api.socialSignup(provider, mockUserData);
            
            if (response.success) {
                document.querySelector('.signup-form').style.display = 'none';
                document.getElementById('successMessage').classList.add('show');
                signupController.showToast('success', 'Account Created', 'Your account has been created successfully!');
            } else {
                signupController.showToast('error', 'Signup Failed', response.error);
            }
        } catch (error) {
            console.error('Social signup error:', error);
            signupController.showToast('error', 'Network Error', 'Please try again.');
        }
    }, 2000);
}

function redirectToLogin() {
    // In a real app, this would redirect to login page
    signupController.showToast('info', 'Redirecting', 'Taking you to login page...');
    setTimeout(() => {
        window.location.href = '/login.html';
    }, 2000);
}

function openTerms(e) {
    e.preventDefault();
    signupController.showToast('info', 'Terms of Service', 'Opening terms of service in new tab...');
    // In real app, open terms page
}

function openPrivacy(e) {
    e.preventDefault();
    signupController.showToast('info', 'Privacy Policy', 'Opening privacy policy in new tab...');
    // In real app, open privacy page
}

// Initialize
let signupController;

document.addEventListener('DOMContentLoaded', function() {
    signupController = new SignupController();
});