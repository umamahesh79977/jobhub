// Get DOM elements
const signinForm = document.getElementById('signinForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.querySelector('.password-toggle');
const signinBtn = document.querySelector('.signin-btn');

// --- Password Visibility Toggle ---
passwordToggle.addEventListener('click', () => {
    // Toggle the type attribute
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Toggle the icon
    passwordToggle.classList.toggle('fa-eye');
    passwordToggle.classList.toggle('fa-eye-slash');
});

// --- Form Validation and Submission ---
signinForm.addEventListener('submit', async (e) => {
    // Prevent default form submission
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    // Validate inputs
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    let isValid = true;

    if (email === '') {
        showError(emailInput, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    }

    if (password === '') {
        showError(passwordInput, 'Password is required');
        isValid = false;
    }

    if (isValid) {
        // Show loading state
        signinBtn.classList.add('loading');
        signinBtn.disabled = true;

        // Simulate an API call
        await simulateApiCall();

        // On "success"
        alert('Sign in successful!');
        // In a real app, you would redirect the user or update the UI
        // window.location.href = '/dashboard';

        // Reset loading state
        signinBtn.classList.remove('loading');
        signinBtn.disabled = false;
        signinForm.reset();
    }
});

// --- Helper Functions ---

// Function to show an error message
function showError(input, message) {
    const inputGroup = input.closest('.input-group');
    inputGroup.classList.add('error');
    const errorDiv = inputGroup.querySelector('.error');
    errorDiv.textContent = message;
}

// Function to clear all errors
function clearErrors() {
    const inputGroups = document.querySelectorAll('.input-group');
    inputGroups.forEach(group => {
        group.classList.remove('error');
        const errorDiv = group.querySelector('.error');
        if (errorDiv) {
            errorDiv.textContent = '';
        }
    });
}

// Function to validate email format
function isValidEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Function to simulate a network request
function simulateApiCall() {
    return new Promise(resolve => {
        setTimeout(resolve, 2000); // Simulate 2-second delay
    });
}