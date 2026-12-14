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

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  signupStatus.textContent = "";

  checkPasswordMatch();
  if (!signupForm.reportValidity()) return;

  const email = signupEmail.value.trim();
  const password = signupPassword.value;
  const submitButton = signupForm.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  signupStatus.textContent = "Creating account...";

  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/index.html`
      }
    });

    if (error) {
      signupStatus.textContent = error.message;
      return;
    }

    signupForm.reset();

    if (data.session) {
      signupStatus.textContent = "Account created.";
    } else {
      signupStatus.textContent =
        `Account created. Check ${email} for a confirmation email before signing in.`;
    }
  } catch {
    signupStatus.textContent =
      "Could not connect to Supabase. Check your connection and try again.";
  } finally {
    submitButton.disabled = false;
  }
});

signupEmail.addEventListener("input", () => {
  signupStatus.textContent = "";
});
