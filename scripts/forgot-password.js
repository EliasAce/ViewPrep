const forgotPasswordForm = document.querySelector("#forgot-password-form");
const recoveryError = document.querySelector("#recovery-error");
const recoverySuccess = document.querySelector("#recovery-success");

forgotPasswordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  recoveryError.hidden = true;
  recoverySuccess.hidden = true;

  const email = document.querySelector("#email").value.trim();

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: "http://127.0.0.1:4173/pages/reset-password.html"
  });

  if (error) {
    recoveryError.textContent = "Unable to send reset link. Please try again.";
    recoveryError.hidden = false;
    return;
  }

  recoverySuccess.textContent = "If an account exists with this email, a password reset link will be sent.";
  recoverySuccess.hidden = false;
});