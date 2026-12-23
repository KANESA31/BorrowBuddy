
const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");


// SHOW / HIDE PASSWORD

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});


// LOGIN FORM VALIDATION

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    message.className = "message";

    if (emailValue === "" || passwordValue === "") {

        message.textContent =
            "Please enter your email and password.";

        message.classList.add("error");

        return;

    }

    message.textContent =
        "Login form validated. Backend authentication will be connected next.";

    message.classList.add("success");

});
