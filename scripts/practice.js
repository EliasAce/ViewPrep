const answer = document.querySelector("#answer");
const finishButton = document.querySelector("#finish-session");

finishButton.addEventListener("click", () => {
  sessionStorage.setItem("viewprep:lastAnswer", answer.value.trim());
  window.location.href = "feedback.html";
});
