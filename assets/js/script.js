
/* =====================================
   IMAN NAJWA - PORTFOLIO JAVASCRIPT
===================================== */

// Automatically update footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// MOBILE NAVIGATION
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("active");

        const isExpanded = navigation.classList.contains("active");
        menuButton.setAttribute("aria-expanded", isExpanded);
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}


// PROJECT SLIDER
const projectSlides = document.querySelectorAll(".project-slide");
const previousButton = document.getElementById("prevProject");
const nextButton = document.getElementById("nextProject");
const projectStatus = document.getElementById("projectStatus");

let currentProject = 0;

function showProject(index) {
    if (!projectSlides.length) return;

    projectSlides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    projectSlides[index].classList.add("active");

    if (projectStatus) {
        const current = String(index + 1).padStart(2, "0");
        const total = String(projectSlides.length).padStart(2, "0");

        projectStatus.textContent = `${current} / ${total}`;
    }
}

if (previousButton && nextButton && projectSlides.length > 0) {

    previousButton.addEventListener("click", function () {
        currentProject--;

        if (currentProject < 0) {
            currentProject = projectSlides.length - 1;
        }

        showProject(currentProject);
    });

    nextButton.addEventListener("click", function () {
        currentProject++;

        if (currentProject >= projectSlides.length) {
            currentProject = 0;
        }

        showProject(currentProject);
    });

    showProject(currentProject);
}


// CONTACT FORM
// Opens the visitor's email application with the message prepared.
// This does not send the message automatically.

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const subject = document.getElementById("visitorSubject").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();

        const recipient = "imannajwazahri@gmail.com";

        const emailSubject = encodeURIComponent(subject);
        const emailBody = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        window.location.href =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
    });
}

console.log("Iman Najwa's portfolio website loaded successfully.");
