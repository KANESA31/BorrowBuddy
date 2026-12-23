
const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const message = document.getElementById("message");


// =========================================
// PASSWORD VISIBILITY TOGGLE
// =========================================

const toggleButtons = document.querySelectorAll(".toggle-password");

toggleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const targetId = button.getAttribute("data-target");
        const input = document.getElementById(targetId);

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }

    });

});


// =========================================
// REGISTRATION FORM VALIDATION
// =========================================

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    message.textContent = "";
    message.className = "message";

    const nameValue = fullName.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;


    // Check empty fields

    if (
        nameValue === "" ||
        emailValue === "" ||
        passwordValue === "" ||
        confirmValue === ""
    ) {

        showMessage("Please fill in all fields.", "error");
        return;

    }


    // Check password length

    if (passwordValue.length < 8) {

        showMessage(
            "Password must contain at least 8 characters.",
            "error"
        );

        return;

    }


    // Check password matching

    if (passwordValue !== confirmValue) {

        showMessage(
            "Passwords do not match. Please try again.",
            "error"
        );

        return;

    }


    // Check terms

    if (!terms.checked) {

        showMessage(
            "Please accept the Terms and Conditions.",
            "error"
        );

        return;

    }


    // Frontend validation success only

    showMessage(
        "Form validated successfully! Backend registration will be connected next.",
        "success"
    );

});


// =========================================
// DISPLAY MESSAGE
// =========================================

function showMessage(text, type) {

    message.textContent = text;
    message.className = "message " + type;

}
