import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { app } from './firebase-config.js';

const auth = getAuth(app);

// Get DOM elements
const signinForm = document.getElementById('signinForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.querySelector('.password-toggle');
const signinBtn = document.querySelector('.signin-btn');
const forgotLink = document.querySelector('.forgot-password');

// Password toggle
if (passwordToggle) {
    passwordToggle.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        passwordToggle.classList.toggle('fa-eye');
        passwordToggle.classList.toggle('fa-eye-slash');
    });
}

signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email) {
        showError(emailInput, 'Email is required');
        return;
    }
    if (!isValidEmail(email)) {
        showError(emailInput, 'Enter a valid email');
        return;
    }
    if (!password) {
        showError(passwordInput, 'Password is required');
        return;
    }

    signinBtn.classList.add('loading');
    signinBtn.disabled = true;

    try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        // Signed in
        window.location.href = '/';
    } catch (err) {
        console.error('Signin error', err);
        showError(emailInput, err.message || 'Sign in failed');
    } finally {
        signinBtn.classList.remove('loading');
        signinBtn.disabled = false;
    }
});

if (forgotLink) {
    forgotLink.addEventListener('click', async (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        if (!email) {
            showError(emailInput, 'Enter email to reset password');
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            alert('Password reset email sent');
        } catch (err) {
            console.error('Reset error', err);
            alert(err.message || 'Unable to send reset email');
        }
    });
}

function showError(input, message) {
    const inputGroup = input.closest('.input-group');
    if (!inputGroup) return;
    inputGroup.classList.add('error');
    const errorDiv = inputGroup.querySelector('.error');
    if (errorDiv) errorDiv.textContent = message;
}

function clearErrors() {
    const inputGroups = document.querySelectorAll('.input-group');
    inputGroups.forEach(group => {
        group.classList.remove('error');
        const errorDiv = group.querySelector('.error');
        if (errorDiv) errorDiv.textContent = '';
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}