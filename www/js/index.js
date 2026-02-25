document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    document.getElementById("loginBtn").addEventListener("click", login);
}

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("errorMsg");

    if (username === "admin" && password === "1234") {
        alert("Login successful!");
        // Example redirect:
        // window.location.href = "home.html";
    } else {
        errorMsg.textContent = "Invalid username or password ❌";
    }
}