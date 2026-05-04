let isLogin = true;

const formTitle = document.getElementById("form-title");
const toggleText = document.getElementById("toggle");
const form = document.getElementById("form");

toggleText.addEventListener("click", () => {
    isLogin = !isLogin;

    formTitle.textContent = isLogin ? "Login" : "Register";
    toggleText.textContent = isLogin 
        ? "Don't have an account? Register" 
        : "Already have an account? Login";
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    if (isLogin) {
        alert("Login Successful (Demo)");
    } else {
        alert("Registration Successful (Demo)");
    }
});