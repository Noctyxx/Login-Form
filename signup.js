const signupForm = document.getElementById('signupForm');
const newEmailInput = document.getElementById('newEmail');
const newPasswordInput = document.getElementById('newPassword');
const newEmailError = document.getElementById('newEmailError');
const newPasswordError = document.getElementById('newPasswordError');
const signupSuccessMessage = document.getElementById('signupSuccessMessage');

signupForm.addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;
    
    newEmailError.textContent = '';
    newPasswordError.textContent = '';
    signupSuccessMessage.textContent = '';
    
    newEmailInput.style.borderColor = '#cbd5e1';
    newPasswordInput.style.borderColor = '#cbd5e1';

    const emailValue = newEmailInput.value.trim();
    const passwordValue = newPasswordInput.value.trim();

    if (emailValue === '') {
        newEmailError.textContent = 'Email address is required.';
        newEmailInput.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        newEmailError.textContent = 'Please enter a valid email format.';
        newEmailInput.style.borderColor = '#e74c3c';
        isValid = false;
    }

    if (passwordValue === '') {
        newPasswordError.textContent = 'Password is required.';
        newPasswordInput.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (passwordValue.length < 6) {
        newPasswordError.textContent = 'Password must be at least 6 characters long.';
        newPasswordInput.style.borderColor = '#e74c3c';
        isValid = false;
    }

    if (isValid) {
        signupSuccessMessage.textContent = 'Account created successfully! Redirecting to login...';
        
        newEmailInput.style.borderColor = '#2ecc71';
        newPasswordInput.style.borderColor = '#2ecc71';
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
});