const recentFeedback = document.querySelector("#recent-feedback");

const completedAnswer = sessionStorage.getItem("viewprep:lastAnswer");
if (completedAnswer) {
  recentFeedback.textContent = "A practice session was completed. Review your feedback.";
}
