const $ = (selector) => document.querySelector(selector);

$('#loginPageBtn').addEventListener('click', () => {
    loadTemplate('./template/login.html', setupLoginPage);
});

$('#signupPageBtn').addEventListener('click', () => {
    loadTemplate('./template/signup.html', setupSignupPage);
});

function loadTemplate(url, setupCallback) {
    fetch(url)
        .then((response) => response.text())
        .then((fragments) => {
            $('#contentContainer').innerHTML = fragments;
            setupCallback();
        });
}

function setupLoginPage() {
    $('#loginForm').addEventListener('submit', (e) => {
        e.preventDefault(); // para to prevent sa submission kag page reload 
        
        const email = $('#username').value;
        const password = $('#password').value;

        if (!email || !password) {
            alert('Please enter both email and password');
            return;
        }

        fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Login successful! Welcome ' + data.user.firstname + ' ' + data.user.lastname);
                // Clear the form
                $('#username').value = '';
                $('#password').value = '';
            } else {
                alert('Error: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Login failed. Please try again.');
        });
    });

    $('#goToSignup').addEventListener('click', (e) => {
        e.preventDefault();
        loadTemplate('./template/signup.html', setupSignupPage);
    });
}

function setupSignupPage() {
    $('#signupForm').addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const firstname = $('#firstname').value;
        const lastname = $('#lastname').value;
        const email = $('#email').value;
        const birthdate = $('#birthdate').value;
        const password = $('#password').value;
        const repassword = $('#repassword').value;

        if (!firstname || !lastname || !email || !birthdate || !password || !repassword) {
            alert('Please fill in all fields');
            return;
        }

        if (password !== repassword) {
            alert('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            alert('Password should be at least 6 characters long');
            return;
        }

        fetch('/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ firstname, lastname, email, birthdate, password, repassword })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Signup successful! You can now login.');
                loadTemplate('./template/login.html', setupLoginPage);
            } else {
                alert('Error: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Signup failed. Please try again.');
        });
    });

    $('#goToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        loadTemplate('./template/login.html', setupLoginPage);
    });
}