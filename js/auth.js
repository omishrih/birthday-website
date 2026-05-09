// Default credentials
const DEFAULT_USERNAME = "Amogh";
const DEFAULT_PASSWORD = "medha";

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (
        username === DEFAULT_USERNAME &&
        password === DEFAULT_PASSWORD
    ) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("name", "Amogh");
 
        window.location.href = "index.html";
    } else {
        alert("Invalid username or password");
    }
}