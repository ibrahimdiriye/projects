function validateForm() {
var username = document.getElementById("username").value;
var password = document.getElementById("password").value;
var errorMessage = document.getElementById("error-message");
// Predefined username and password
var predefinedUsername = "admin";
var predefinedPassword = "password123";
if (username === "" || password === "") {
errorMessage.textContent = "Both fields are required!";
return false;
} else if (username !== predefinedUsername || password !== predefinedPassword) {
errorMessage.textContent = "Invalid username or password!";
return false;
} else {
errorMessage.textContent = "";
// Redirect to dashboard page after successful login
window.location.href = "dashboard.html";
return false; // Prevent form submission since we're handling the redirect
}
}