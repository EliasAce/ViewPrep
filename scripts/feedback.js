const answer = sessionStorage.getItem("viewprep:lastAnswer");

if (answer) {
  const feedbackContent = document.querySelector("#feedback-content");
  const answerPreview = document.createElement("article");
  answerPreview.className = "card answer-preview";
  answerPreview.innerHTML = "<h2>Your answer</h2><p></p>";
  answerPreview.querySelector("p").textContent = answer;
  feedbackContent.append(answerPreview);
}
