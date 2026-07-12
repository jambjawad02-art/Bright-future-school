// js/action.js

document.addEventListener('DOMContentLoaded', () => {

    const admissionForm = document.getElementById('admissionForm');
    const formMessage = document.getElementById('formMessage');

    if (admissionForm && formMessage) {
        admissionForm.addEventListener('submit', async (event) => { // Use async for fetch
            event.preventDefault(); // Prevent default form submission

            // Clear previous messages and show "Processing..."
            formMessage.textContent = 'Processing your application...';
            formMessage.className = 'message-area processing'; // You might want to style this
            formMessage.style.display = 'block';

            // Collect form data
            const formData = new FormData(admissionForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            console.log('Submitting data:', data); // Log data for debugging

            try {
                // --- REPLACE THIS URL WITH YOUR ACTUAL BACKEND API ENDPOINT ---
                const response = await fetch('/api/submit-admission', { // Example API endpoint
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                });

                // --- Handle Server Response ---
                if (response.ok) {
                    const result = await response.json(); // Assuming server returns JSON
                    formMessage.textContent = result.message || 'Application submitted successfully!';
                    formMessage.className = 'message-area success';
                    admissionForm.reset(); // Clear the form on success
                } else {
                    // Try to get error message from server, otherwise use generic
                    let errorMessage = 'Failed to submit application. Please try again later.';
                    try {
                        const errorData = await response.json();
                        errorMessage = errorData.message || errorMessage;
                    } catch (e) {
                        // Server might not return JSON on error
                        errorMessage = `Error ${response.status}: ${response.statusText}`;
                    }
                    formMessage.textContent = errorMessage;
                    formMessage.className = 'message-area error';
                }
            } catch (error) {
                // Handle network errors or issues connecting to the server
                console.error('Network or server error:', error);
                formMessage.textContent = 'Network error. Could not connect to server. Please check your connection.';
                formMessage.className = 'message-area error';
            } finally {
                // Hide message after a few seconds, or keep it visible for errors
                if (!formMessage.classList.contains('error')) {
                    setTimeout(() => {
                        formMessage.style.display = 'none';
                    }, 7000); // Keep message visible for 7 seconds on success
                }
            }
        });
    }

    // --- Placeholder for other JS functionality if needed ---
    console.log("Bright Future School Admission Action JS loaded.");
});
