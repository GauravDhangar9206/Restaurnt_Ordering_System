document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Handle Multiple Password Toggles
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Get the target input ID from data attribute
            const targetId = this.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            const icon = this.querySelector('i');

            // Toggle the type attribute
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle the eye / eye-slash icon
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    });

    // 2. Client-side Password Match Validation
    const signupForm = document.getElementById('signupForm');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const passwordError = document.getElementById('passwordError');

    signupForm.addEventListener('submit', function(e) {
        if (password.value !== confirmPassword.value) {
            e.preventDefault(); // Stop form submission
            
            // Highlight error
            confirmPassword.classList.add('is-invalid');
            confirmPassword.style.borderColor = '#dc3545';
            passwordError.classList.remove('d-none');
        }
    });

    // Remove error styling when user starts typing again
    confirmPassword.addEventListener('input', function() {
        confirmPassword.classList.remove('is-invalid');
        confirmPassword.style.borderColor = ''; // reset to css default
        passwordError.classList.add('d-none');
    });
});