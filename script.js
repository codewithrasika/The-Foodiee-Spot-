/* =========================
   1. HOME PAGE FOOD SLIDER
========================= */

// Select only slides inside food-slider
let slides = document.querySelectorAll(".food-slider .slide");

// Starting slide
let currentSlide = 0;


// Function to show slide
function showSlide() {

    // Check if slides are available
    if (slides.length === 0) {
        return;
    }

    // Remove active class from all slides
    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    // Add active class to current slide
    slides[currentSlide].classList.add("active");

    // Move to next slide
    currentSlide++;

    // If last slide is reached, start from first
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
}


// Run slider only if slides exist
if (slides.length > 0) {

    // Show first slide immediately
    showSlide();

    // Change slide every 3 seconds
    setInterval(showSlide, 3000);

}


/* =========================
   2. CONTACT FORM
========================= */

// Select contact form
let contactForm = document.getElementById("contactForm");

// Select success message
let successMessage = document.getElementById("success-message");


// Check if contact form exists
if (contactForm && successMessage) {

    // When user submits form
    contactForm.addEventListener("submit", function(event) {

        // Prevent page from refreshing
        event.preventDefault();

        // Display success message
        successMessage.style.display = "block";

        // Clear form fields
        contactForm.reset();

    });

}