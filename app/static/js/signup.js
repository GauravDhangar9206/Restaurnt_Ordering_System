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


// Sending data in JSON format (post request)
const form = document.getElementById('signupForm')

const action_url = form.action

console.log(action_url);

form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const first_name = document.getElementById('firstName').value
    const last_name = document.getElementById('lastName').value
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const confirm_password = document.getElementById('confirmPassword').value

    const data = {
        first_name : first_name,
        last_name : last_name,
        email : email,
        password : password,
        confirm_password : confirm_password
    };

    const response = await fetch(action_url, {
        method : "POST",
        headers : {
            "Content-Type": 'application/json'
        },
        body : JSON.stringify(data)
    });

    const result = await response.json()

    if (response.ok) {
        window.location.href = result.redirect
    }
    else {
        const error = new Error(`HTTP ${response.status} ${result.detail}`)
        error.status = response.status
        throw error
    }
})