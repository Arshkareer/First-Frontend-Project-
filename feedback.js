document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Collecting form data
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const skills = document.getElementById("skills").value;
    const rating = document.getElementById("rating").value;
    const comments = document.getElementById("comments").value;

    const responseMessage = document.getElementById("responseMessage");

    // Simple form validation
    if (name && email && skills) {
        // Display feedback message
        responseMessage.innerHTML = `
            <h3>Thank you for your feedback, ${name}!</h3>
            <p><strong>Session:</strong> ${skills}</p>
            <p><strong>Rating:</strong> ${rating}/5</p>
            <p><strong>Comments:</strong> ${comments}</p>
        `;
        responseMessage.classList.add('show'); // Add class to show response message
    } else {
        responseMessage.innerHTML = "<p>Please fill in all required fields.</p>";
        responseMessage.classList.add('show'); // Show error message
    }
});
