document.addEventListener("DOMContentLoaded", function() {
    const togglePassword = document.querySelector('#togglePassword');
    const passwordInput = document.querySelector('#password');
    const icon = togglePassword.querySelector('i');

    togglePassword.addEventListener('click', function (e) {
        // Toggle the type attribute
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle the eye / eye-slash icon
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });
});


// form data send
const loginForm = document.getElementById('loginForm')

const req_url = loginForm.action // request url

loginForm.addEventListener('submit', async (e) =>{
	e.preventDefault()

	const email = document.getElementById('email').value
	const password = document.getElementById('password').value

	// json data
	const data = {
		email: email,
		password: password
	};

	// response from backend (req_url)
	const response = await fetch(req_url, {
		method : "POST",
		headers : {
			"Content-Type": 'application/json'
		},
		body : JSON.stringify(data)
	});

	// response result
	const result = await response.json();

	if (response.ok) {
		window.location.href = result.redirect
	}
	else {
		// raise error
		// console.log(`HTTP ${response.status}`)
		const error = new Error(`HTTP ${response.status} ${result.detail}`)
		error.status = response.status
		throw error
	}
})