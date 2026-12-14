const signupForm = document.querySelector("#sign-up-form");
const signupEmail = document.querySelector("#signup-email");
const signupPassword = document.querySelector("#signup-password");
const confirmPassword = document.querySelector("#confirm-password");
const signupStatus = document.querySelector("#signup-status");

function checkPasswordMatch() {
  if (confirmPassword.value && confirmPassword.value !== signupPassword.value) {
    confirmPassword.setCustomValidity("The passwords do not match.");
  } else {
    confirmPassword.setCustomValidity("");
  }
}

signupPassword.addEventListener("input", checkPasswordMatch);
confirmPassword.addEventListener("input", checkPasswordMatch);

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signupStatus.textContent = "";
  checkPasswordMatch();

  if (!signupForm.reportValidity()) return;

  // Signup is intentionally not connected to Supabase yet. Do not store or log
  // the password here; connect this form to the shared Auth service after the
  // team agrees on signup fields and the browser client configuration.
  signupStatus.textContent = "The form is valid. Account creation will be connected to Supabase next.";
});

signupEmail.addEventListener("input", () => {
  signupStatus.textContent = "";
});
