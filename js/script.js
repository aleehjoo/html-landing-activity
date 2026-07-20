/* ============================================================
   Interactivity for the portfolio page

   REQUIRED FEATURES (assignment):
   1) Validate the contact form, then show an alert when it is submitted
   2) Change the portfolio section background when a project title is clicked

   EXTRA "pizzazz":
   3) Scroll-reveal animations as sections come into view
   4) Highlight the active navbar link while scrolling
   5) Shrink the navbar slightly after scrolling down
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Feature 1: Contact form submit alert ---------- */
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (event) {
    // Stop the page from actually reloading/submitting
    event.preventDefault();
    event.stopPropagation();

    // Trim first, so a field containing only spaces counts as empty
    ["name", "email", "message"].forEach(function (id) {
      const field = document.getElementById(id);
      field.value = field.value.trim();
    });

    // Ask the browser to check every field against its HTML rules
    // (required, type="email", minlength). If anything fails, show the
    // error messages, focus the first bad field, and stop — no alert.
    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      const firstInvalid = contactForm.querySelector(":invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    // From here on, every field is valid.
    const name = document.getElementById("name").value;
    const greeting = name ? name : "there";

    alert("Thanks, " + greeting + "! Your message has been sent.");

    // Clear the form after "sending", and clear the validation marks too
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });


  /* ---------- Feature 2: Click a project title to change the
       portfolio section's background color ---------- */
  const portfolio = document.getElementById("portfolio");
  const projectTitles = document.querySelectorAll(".project-title");

  // A small palette to cycle through (clearly-visible Evangelion-toned tints)
  const colors = ["#d7c4ec", "#d5e79a", "#f0d79f", "#c9c2d6", "#ffffff"];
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


  /* ---------- Feature 3: Scroll-reveal animations ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // reveal once, then stop watching
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Fallback: if the browser is old, just show everything
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }


  /* ---------- Feature 4 & 5: Active nav link + navbar shrink on scroll ---------- */
  const navbar = document.getElementById("mainNav");
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");

  function onScroll() {
    // Shrink navbar after scrolling a bit
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Highlight the nav link for the section currently in view
    let currentId = "";
    sections.forEach(function (section) {
      const top = section.offsetTop - 90;
      if (window.scrollY >= top) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentId) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", onScroll);
  onScroll(); // run once on load


  /* ---------- Nicety: close the mobile navbar after clicking a link ---------- */
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const collapse = document.getElementById("navLinks");
      if (collapse.classList.contains("show")) {
        // Use Bootstrap's Collapse API to hide it
        const bsCollapse = bootstrap.Collapse.getInstance(collapse)
          || new bootstrap.Collapse(collapse, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

});
