const resetPasswordForm = document.querySelector("#reset-password-form");
const resetError = document.querySelector("#reset-error");
const resetSuccess = document.querySelector("#reset-success");
const recoveryStatus = document.querySelector("#recovery-status");

let recoveryVerified = false;

supabaseClient.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY" && session) {
    recoveryVerified = true;
    resetPasswordForm.hidden = false;
    recoveryStatus.hidden = true;
  }
});

setTimeout(() => {
  if (!recoveryVerified) {
    recoveryStatus.textContent =
      "Invalid or expired recovery link. Please request a new one.";
    recoveryStatus.classList.add("error-message");
  }
}, 5000);

resetPasswordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  resetError.hidden = true;
  resetSuccess.hidden = true;

  if (!recoveryVerified) {
    return;
  }

  const password = document.querySelector("#password").value;
  const confirmPassword = document.querySelector("#confirm-password").value;

  if (password !== confirmPassword) {
    resetError.textContent = "Passwords do not match.";
    resetError.hidden = false;
    return;
  }

  const { error } = await supabaseClient.auth.updateUser({
    password: password
  });

  if (error) {
    resetError.textContent = error.message;
    resetError.hidden = false;
    return;
  }

  recoveryVerified = false;
  resetSuccess.textContent = "Password successfully reset.";
  resetSuccess.hidden = false;

  const { error: signOutError } = await supabaseClient.auth.signOut();

  if (signOutError) {
    resetError.textContent = signOutError.message;
    resetError.hidden = false;
    return;
  }

  setTimeout(() => {
    window.location.href = "../index.html";
  }, 2000);
});