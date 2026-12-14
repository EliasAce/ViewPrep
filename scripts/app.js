const signInForm = document.querySelector("#sign-in-form");
const loginError = document.querySelector("#login-error");

signInForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    loginError.hidden = true;
    loginError.textContent = "";

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
      if (error.code === "email_not_confirmed") {
        loginError.textContent =
            "Please verify your email address before signing in.";
    } else {
        loginError.textContent = error.message;
    }

    loginError.hidden = false;
    return;
}

    window.location.href = "pages/dashboard.html";
});