// Scroll to Contact Section when Contact Us button is clicked
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Optional: Handle form validation or submission with JS
document.getElementById('contactForm').addEventListener('submit', function(event) {
    alert("Your message has been sent!"); // Simple alert after form submission
});
