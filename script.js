// ===== Smooth Scroll for Navbar Links =====
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ===== Mobile Navbar Toggle =====
const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector("nav ul");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== Resume Download Button =====
const resumeBtn = document.getElementById("resumeBtn");
if (resumeBtn) {
  resumeBtn.addEventListener("click", () => {
    window.open("assets/resume.pdf", "_blank");
  });
}

// ===== Contact Form Handling with Formspree =====
const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector("#form-status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        statusMessage.textContent = "Thank you! Your message has been sent.";
        form.reset();
        statusMessage.style.color = "green";
      } else {
        statusMessage.textContent = "Oops! There was a problem submitting your form.";
        statusMessage.style.color = "red";
      }
    } catch (error) {
      statusMessage.textContent = "Something went wrong. Try again later.";
      statusMessage.style.color = "red";
    }
  });
}

