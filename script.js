// =====================
// Part 1: Event Handling
// =====================

// Counter button logic
let count = 0;
const countBtn = document.getElementById("count-btn");
const countDisplay = document.getElementById("count-display");

countBtn.addEventListener("click", () => {
  count++;
  countDisplay.textContent = `Count: ${count}`;
});

// Theme toggle (light/dark mode)
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// =============================
// Part 2: Interactive Elements
// =============================

// FAQ toggle logic
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    answer.classList.toggle("hidden");
  });
});

// ==========================
// Part 3: Form Validation
// ==========================

const form = document.getElementById("signup-form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevent page reload

  // Input fields
  const nameInput = document.getElementById("name").value.trim();
  const emailInput = document.getElementById("email").value.trim();
  const passwordInput = document.getElementById("password").value;

  // Error spans
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const formSuccess = document.getElementById("form-success");

  // Reset messages
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  formSuccess.textContent = "";

  let valid = true;

  // Name validation
  if (nameInput.length < 2) {
    nameError.textContent = "Name must be at least 2 characters.";
    valid = false;
  }

  // Email validation (regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(emailInput)) {
    emailError.textContent = "Enter a valid email (e.g. user@example.com).";
    valid = false;
  }

  // Password validation
  if (passwordInput.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  // If valid → success message
  if (valid) {
    formSuccess.textContent = "✅ Form submitted successfully!";
    form.reset();
  }
});
