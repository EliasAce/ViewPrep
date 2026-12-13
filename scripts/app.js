const signInForm = document.querySelector("#sign-in-form");

signInForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "pages/dashboard.html";
});
