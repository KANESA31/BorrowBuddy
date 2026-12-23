
// ========================================
// 1. SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ========================================
// 2. NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// ========================================
// 3. SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(
    ".category-card, .step-card, .benefit-card, .about-content"
);

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(function(element) {

    element.classList.add("reveal");

    observer.observe(element);

});


// ========================================
// 4. BACK TO TOP BUTTON
// ========================================

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);


window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});


backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ========================================
// 5. CURRENT YEAR IN FOOTER
// ========================================

const footerText = document.querySelector("footer p:last-child");

if (footerText) {

    footerText.textContent =
        "© " + new Date().getFullYear() +
        " BorrowBuddy. All Rights Reserved.";

}

