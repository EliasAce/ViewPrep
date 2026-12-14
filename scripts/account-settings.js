const changePasswordForm = document.querySelector("#change-password-form");
const settingsError = document.querySelector("#settings-error");
const settingsSuccess = document.querySelector("#settings-success");
const emailInput = document.querySelector("#email");

async function loadAccount() {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
        window.location.replace("../index.html");
        return;
    }

    emailInput.value = data.user.email;
}

loadAccount();

changePasswordForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    settingsError.hidden = true;
    settingsSuccess.hidden = true;

    const currentPassword = document.querySelector("#current-password").value;
    const newPassword = document.querySelector("#new-password").value;
    const confirmPassword = document.querySelector("#confirm-password").value;

    if (newPassword !== confirmPassword) {
        settingsError.textContent = "Passwords do not match.";
        settingsError.hidden = false;
        return;
    }

    if (newPassword === currentPassword) {
        settingsError.textContent = "New password must be different from your current password.";
        settingsError.hidden = false;
        return;
    }

    const { error: loginError } = await supabaseClient.auth.signInWithPassword({
        email: emailInput.value,
        password: currentPassword
    });

    if (loginError) {
        settingsError.textContent = "Unable to verify current password.";
        settingsError.hidden = false;
        return;
    }

    const { error: updateError } = await supabaseClient.auth.updateUser({
        password: newPassword
    });

    if (updateError) {
        settingsError.textContent = updateError.message;
        settingsError.hidden = false;
        return;
    }

    settingsSuccess.textContent = "Password successfully changed.";
    settingsSuccess.hidden = false;

    changePasswordForm.reset();
    await loadAccount();
});