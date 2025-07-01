document.addEventListener('DOMContentLoaded', () => {
    // Common utility functions
    const showAlert = (message, isSuccess = false) => {
        alert(message);
        if (isSuccess) {
            // You can replace this with a more elegant notification system
            console.log('Success:', message);
        }
    };

    const redirect = (url) => {
        window.location.href = url;
    };

    // Handle Registration Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        console.log(registerForm.json);
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Client-side validation
            if (!fullName || !email || !password || !confirmPassword) {
                showAlert('Please fill in all fields');
                return;
            }

            if (password !== confirmPassword) {
                showAlert('Passwords do not match!');
                return;
            }

            if (password.length < 6) {
                showAlert('Password should be at least 6 characters');
                return;
            }

            try {
                const response = await fetch('http://localhost:3001/api/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ fullName, email, password }),
                });

                const data = await response.json();
                
                if (response.ok) {
                    redirect('http://127.0.0.1:5500/backend/Authentication/public/login.html');
                    // showAlert('Registration successful! You can now login.', true);
                } else {
                    showAlert(data.error || 'Registration failed. Please try again.');
                }
            } catch (error) {
                console.error('Registration error:', error);
                showAlert('An error occurred during registration. Please try again.');
            }
        });
    }

    // Handle Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            // Client-side validation
            if (!email || !password) {
                showAlert('Please fill in all fields');
                return;
            }

            try {
                const response = await fetch('http://localhost:3001/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, password }),
                });

                const data = await response.json();

                if (response.ok) {
                    showAlert('Login successful!', true);
                    // Store user data in localStorage if needed
                    localStorage.setItem('user', JSON.stringify(data.user));
                    // Redirect to dashboard
                redirect('http://127.0.0.1:5500/Frontend/patient_dashboard/patient_dashboard.html');
                } else {
                    showAlert(data.error || 'Login failed. Please check your credentials.');
                }
            } catch (error) {
                console.error('Login error:', error);
                showAlert('An error occurred during login. Please try again.');
            }
        });
    }
});