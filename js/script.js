/* ============================================================
   Interactivity for the portfolio page
   1) Show an alert when the contact form is submitted
   2) Change the portfolio section background when a title is clicked
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Feature 1: Contact form submit alert ---------- */
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (event) {
    // Stop the page from actually reloading/submitting
    event.preventDefault();

    // Grab the name so the message feels personal (optional nicety)
    const name = document.getElementById("name").value.trim();
    const greeting = name ? name : "there";

    alert("Thanks, " + greeting + "! Your message has been sent.");

    // Clear the form after "sending"
    contactForm.reset();
  });


  /* ---------- Feature 2: Click a project title to change the
       portfolio section's background color ---------- */
  const portfolio = document.getElementById("portfolio");
  const projectTitles = document.querySelectorAll(".project-title");

  // A small palette to cycle through
  const colors = ["#eef2ff", "#ecfeff", "#fdf2f8", "#f0fdf4", "#ffffff"];
  let colorIndex = 0;

  function changeBackground() {
    portfolio.style.backgroundColor = colors[colorIndex];
    // Move to the next color, looping back to the start
    colorIndex = (colorIndex + 1) % colors.length;
  }

  projectTitles.forEach(function (title) {
    // Click to change color
    title.addEventListener("click", changeBackground);

    // Also allow keyboard users to trigger it with Enter or Space
    title.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        changeBackground();
      }
    });
  });

});
