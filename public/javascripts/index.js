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

//login
function setupLoginPage() {
    $('#loginBtn').addEventListener('click', () => {
        const email = $('#username').value;
        const password = $('#password').value;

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
            } else {
                alert('Error: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Login failed. Please try again.');
        });
    });
}

//signup
function setupSignupPage() {
    $('#signupBtn').addEventListener('click', () => {
        const firstname = $('#firstname').value;
        const lastname = $('#lastname').value;
        const email = $('#email').value;
        const birthdate = $('#birthdate').value;
        const password = $('#password').value;
        const repassword = $('#repassword').value;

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
}