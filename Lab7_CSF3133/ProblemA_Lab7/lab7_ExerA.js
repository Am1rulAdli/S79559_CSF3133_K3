document.addEventListener("DOMContentLoaded", function () {
    /* =========================================================
       1. Automatic Slideshow
       ========================================================= */
    let slideIndex = 0;

    function showSlides() {
        const slides = document.getElementsByClassName("slide");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 3000);
    }

    showSlides();

    /* =========================================================
       2. Volunteer Registration Progress Bar (+ Reset & Full State)
       ========================================================= */
    let progress = 0;
    const bar = document.getElementById("bar");
    const progressText = document.getElementById("progress-text");
    const fullMessage = document.getElementById("full-message");
    const joinBtn = document.getElementById("join");
    const resetBtn = document.getElementById("reset");

    function updateProgressDisplay() {
        bar.style.width = progress + "%";
        bar.textContent = progress + "%";
        progressText.textContent = "Progress: " + progress + "%";

        if (progress >= 100) {
            fullMessage.textContent = "Registration full!";
            joinBtn.disabled = true;
        } else {
            fullMessage.textContent = "";
            joinBtn.disabled = false;
        }
    }

    joinBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            updateProgressDisplay();
        }
    });

    resetBtn.addEventListener("click", function () {
        progress = 0;
        updateProgressDisplay();
    });

    /* =========================================================
       3. Collapsible FAQ Items (Independent Toggling)
       ========================================================= */
    const collapsibleButtons = document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const panel = btn.nextElementSibling;
            if (panel.style.display === "block") {
                panel.style.display = "none";
            } else {
                panel.style.display = "block";
            }
        });
    });
});