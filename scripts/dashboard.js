const recentFeedback = document.querySelector("#recent-feedback");

const completedAnswer = sessionStorage.getItem("viewprep:lastAnswer");
if (completedAnswer) {
  recentFeedback.textContent = "A practice session was completed. Review your feedback.";
}

const signOutButton = document.querySelector("#sign-out-button");

signOutButton.addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    sessionStorage.removeItem("viewprep:lastAnswer");

    window.location.href = "../index.html";
});
