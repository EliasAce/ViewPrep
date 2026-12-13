const screens = [
  { title: "Sign in", description: "This is a placeholder for the sign-in screen." },
  { title: "Dashboard", description: "This is a placeholder for the dashboard." },
  { title: "Practice session", description: "This is a placeholder for a practice session." },
  { title: "Feedback", description: "This is a placeholder for session feedback." },
];

let currentScreen = 0;

const title = document.querySelector("#screen-title");
const description = document.querySelector("#screen-description");
const count = document.querySelector("#screen-count");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const progressSteps = [...document.querySelectorAll(".progress-step")];

function renderScreen() {
  const screen = screens[currentScreen];
  title.textContent = screen.title;
  description.textContent = screen.description;
  count.textContent = `Screen ${currentScreen + 1} of ${screens.length}`;
  backButton.disabled = currentScreen === 0;
  nextButton.disabled = currentScreen === screens.length - 1;

  progressSteps.forEach((step, index) => {
    step.classList.toggle("active", index === currentScreen);
    step.classList.toggle("complete", index < currentScreen);
    if (index === currentScreen) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
}

backButton.addEventListener("click", () => {
  if (currentScreen > 0) {
    currentScreen -= 1;
    renderScreen();
  }
});

nextButton.addEventListener("click", () => {
  if (currentScreen < screens.length - 1) {
    currentScreen += 1;
    renderScreen();
  }
});

renderScreen();
