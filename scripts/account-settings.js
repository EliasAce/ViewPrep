const changePasswordForm = document.querySelector("#change-password-form");
const settingsError = document.querySelector("#settings-error");
const settingsSuccess = document.querySelector("#settings-success");
const emailInput = document.querySelector("#email");
const changeUsernameForm = document.querySelector("#change-username-form");
const currentUsernameInput = document.querySelector("#current-username");
const newUsernameInput = document.querySelector("#new-username");
const usernameError = document.querySelector("#username-error");
const usernameSuccess = document.querySelector("#username-success");

async function loadAccount() {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
        window.location.replace("../index.html");
        return;
    }

    emailInput.value = data.user.email;

    const { data: profile, error: profileError } = await supabaseClient
        .from("profiles")
        .select("full_name")
        .eq("id", data.user.id)
        .single();

    if (profileError) {
        usernameError.textContent = "Unable to load profile.";
        usernameError.hidden = false;
        return;
    }

    currentUsernameInput.value = profile.full_name;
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

changeUsernameForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    usernameError.hidden = true;
    usernameSuccess.hidden = true;

    const newUsername = newUsernameInput.value.trim();

    if (newUsername === "") {
        usernameError.textContent = "Username cannot be empty.";
        usernameError.hidden = false;
        return;
    }

    if (newUsername === currentUsernameInput.value) {
        usernameError.textContent = "New username must be different from your current username.";
        usernameError.hidden = false;
        return;
    }

    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
        window.location.replace("../index.html");
        return;
    }

    const { data: profile, error: updateError } = await supabaseClient
        .from("profiles")
        .update({ full_name: newUsername })
        .eq("id", data.user.id)
        .select("full_name")
        .single();

    if (updateError) {
        usernameError.textContent = updateError.message;
        usernameError.hidden = false;
        return;
    }

    currentUsernameInput.value = profile.full_name;
    newUsernameInput.value = "";

    usernameSuccess.textContent = "Username successfully changed.";
    usernameSuccess.hidden = false;
});