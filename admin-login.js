
// Admin login credentials (for school project testing)
const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "nbsc2026";

// Get login form elements
const adminLoginForm = document.getElementById("adminLoginForm");
const loginMessage = document.getElementById("loginMessage");

// Handle admin login
adminLoginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {

        // Save temporary login status
        sessionStorage.setItem("adminLoggedIn", "true");

        // Go to admin dashboard
        window.location.href = "admin.html";

    } else {
        loginMessage.textContent = "Invalid email or password.";
        loginMessage.style.color = "#DC3545";
    }
});
