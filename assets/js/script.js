// =====================================
// IMAN NAJWA - PORTFOLIO JAVASCRIPT
// =====================================

// Update footer year automatically
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("active");

        const isExpanded = navigation.classList.contains("active");
        menuButton.setAttribute("aria-expanded", isExpanded);
    });
}

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        if (navigation) {
            navigation.classList.remove("active");
        }

        if (menuButton) {
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
});

// Display a message in the browser console
console.log("Iman Najwa's portfolio website loaded successfully.");
