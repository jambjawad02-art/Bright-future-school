document.addEventListener('DOMContentLoaded', () => {

    // --- Toggle Syllabus Details ---
    const syllabusToggles = document.querySelectorAll('.syllabus-toggle');
    syllabusToggles.forEach(button => {
        button.addEventListener('click', () => {
            const courseItem = button.closest('.course-item');
            const details = courseItem.querySelector('.syllabus-details');

            if (details) {
                details.style.display = details.style.display === 'block' ? 'none' : 'block';
                // Add/remove a class for potential CSS animation (requires animations.css)
                if (details.style.display === 'block') {
                    details.classList.add('visible');
                    button.textContent = 'Hide Syllabus';
                } else {
                    details.classList.remove('visible');
                    button.textContent = 'View Syllabus';
                }
            }
        });
    });

    // --- Basic Form Submission Handling (for Admission Form) ---
    const admissionForm = document.getElementById('admissionForm');
    const formMessage = document.getElementById('formMessage');

    if (admissionForm && formMessage) {
        admissionForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            // In a real application, you'd send this data to a server.
            // For this example, we'll simulate a success message.

            // Basic validation check (HTML5 validation should ideally catch most issues)
            if (!admissionForm.checkValidity()) {
                formMessage.textContent = 'Please fill out all required fields correctly.';
                formMessage.className = 'message-area error'; // Apply error styling
                return; // Stop submission if invalid
            }

            // Simulate successful submission
            formMessage.textContent = 'Application submitted successfully! Thank you.';
            formMessage.className = 'message-area success'; // Apply success styling
            admissionForm.reset(); // Clear the form
            // Optionally, hide the message after a few seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }
    
    // --- Basic Form Submission Handling (for Assignment Form) ---
    const assignmentForm = document.getElementById('assignmentForm');
    const assignmentMessage = document.getElementById('assignmentMessage');

    if (assignmentForm && assignmentMessage) {
        assignmentForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            // Simulate successful submission
            assignmentMessage.textContent = 'Assignment submitted successfully!';
            assignmentMessage.className = 'message-area success'; // Apply success styling
            assignmentForm.reset(); // Clear the form
            // Optionally, hide the message after a few seconds
            setTimeout(() => {
                assignmentMessage.style.display = 'none';
            }, 5000);
        });
    }

    // --- Placeholder for potential future interactive elements ---
    // e.g., dynamic loading of content, interactive elements in portals
    console.log("Bright Future School JS loaded.");

});
