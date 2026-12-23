
const signupForm = document.querySelector("#signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get user input
        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const password = document.querySelector("#password").value;
        const confirmPassword = document.querySelector("#confirmPassword").value;

        // Validate email
        if (email === "") {
            alert("Please enter your email!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email!");
            return;
        }

        // Check passwords
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Get existing users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check if email already exists
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        // Create new user
        const newUser = {
            name: name,
            email: email,
            password: password
        };

        // Save user
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");

        window.location.href = "login.html";
    });
}

// LOGIN FUNCTIONALITY

const loginForm = document.querySelector("#loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.querySelector("#loginEmail").value.trim();
        const password = document.querySelector("#loginPassword").value;

        // Get registered users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Find matching user
        const user = users.find(function(user) {
            return user.email === email && user.password === password;
        });

        if (user) {

            localStorage.setItem("loggedInUser", JSON.stringify(user));

            alert("Login successful!");

            // Go to main website
            window.location.href = "index.html";

        } else {
            alert("Invalid email or password!");
        }

    });
}

