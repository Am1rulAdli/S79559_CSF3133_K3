document.addEventListener("DOMContentLoaded", function () {
    /* =========================================================
       1. Coach Profile Card Contact Button
       ========================================================= */
    const contactCoachBtn = document.getElementById("contact-coach-btn");
    const coachContactMsg = document.getElementById("coach-contact-msg");

    contactCoachBtn.addEventListener("click", function () {
        coachContactMsg.textContent = "Reach Coach Daniel at kampusfit@umt.edu.my or sign up below!";
        document.getElementById("join").scrollIntoView({ behavior: "smooth" });
    });

    /* =========================================================
       2. Dynamic Form Completion Progress Bar (+25% per Field)
       ========================================================= */
    const nameInput = document.getElementById("member-name");
    const emailInput = document.getElementById("member-email");
    const phoneInput = document.getElementById("member-phone");
    const activitySelect = document.getElementById("member-activity");

    const progressBar = document.getElementById("form-progress-bar");
    const progressText = document.getElementById("form-progress-text");
    const readyMessage = document.getElementById("ready-message");
    const membershipForm = document.getElementById("membership-form");
    const submitFeedback = document.getElementById("submit-feedback");

    const fields = [nameInput, emailInput, phoneInput, activitySelect];

    // Recalculate progress whenever any field is filled or cleared
    function updateFormProgress() {
        let filledCount = 0;

        fields.forEach(function (field) {
            if (field.value.trim() !== "") {
                filledCount++;
            }
        });

        const percentage = filledCount * 25;
        progressBar.style.width = percentage + "%";
        progressBar.textContent = percentage + "%";
        progressText.textContent = "Form Completion: " + percentage + "%";

        if (percentage === 100) {
            readyMessage.textContent = "Ready to submit!";
        } else {
            readyMessage.textContent = "";
        }
    }

    // Listen to input and change events on every required field
    fields.forEach(function (field) {
        field.addEventListener("input", updateFormProgress);
        field.addEventListener("change", updateFormProgress);
    });

    // Handle form submission cleanly
    membershipForm.addEventListener("submit", function (event) {
        event.preventDefault();
        submitFeedback.textContent = "Thank you, " + nameInput.value.trim() + "! Your KampusFit membership request has been received.";
        membershipForm.reset();
        updateFormProgress();
    });
});