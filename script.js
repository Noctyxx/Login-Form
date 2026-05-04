const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;
    
    emailError.textContent = '';
    passwordError.textContent = '';
    successMessage.textContent = '';
    
    emailInput.style.borderColor = '#cbd5e1';
    passwordInput.style.borderColor = '#cbd5e1';

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (emailValue === '') {
        emailError.textContent = 'Email address is required.';
        emailInput.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        emailError.textContent = 'Please enter a valid email format.';
        emailInput.style.borderColor = '#e74c3c';
        isValid = false;
    }

    if (passwordValue === '') {
        passwordError.textContent = 'Password is required.';
        passwordInput.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (passwordValue.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters long.';
        passwordInput.style.borderColor = '#e74c3c';
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = 'Login successful! Redirecting...';
        
        emailInput.style.borderColor = '#2ecc71';
        passwordInput.style.borderColor = '#2ecc71';
        
        setTimeout(() => {
            form.reset();
            emailInput.style.borderColor = '#cbd5e1';
            passwordInput.style.borderColor = '#cbd5e1';
            successMessage.textContent = '';
        }, 3000);
    }
});