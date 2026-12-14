
// Connect to the ViewPrep database
const supabaseUrl = "https://ogcqhupwwecjwxlyoqpl.supabase.co";
const supabaseKey = "sb_publishable_xeknCwPhZCO9Aes1MjL8qw_9Nx6BWdD";

const db = window.supabase.createClient(supabaseUrl, supabaseKey);

const category = document.querySelector("#category");
const difficulty = document.querySelector("#difficulty");
const questionText = document.querySelector("#question-text");
const questionLabel = document.querySelector("#question-label");
const status = document.querySelector("#question-status");
const nextButton = document.querySelector("#next-question");
const answer = document.querySelector("#answer");
const finishButton = document.querySelector("#finish-session");

let questions = [];
let currentIndex = 0;
let requestNumber = 0;

// Retrieve questions based on selected filters
async function loadQuestions() {
  const request = ++requestNumber;
  questions = [];
  nextButton.disabled = true;
  finishButton.disabled = true;
  questionText.textContent = "Loading question...";
  status.textContent = "";

  const { data: sessionData, error: sessionError } =
    await db.auth.getSession();

  if (request !== requestNumber) return;

  if (sessionError || !sessionData.session) {
    questionText.textContent = "Sign in required";
    status.textContent =
      "A valid Supabase login is required to access the question bank.";
    return;
  }

  const { data, error } = await db
    .from("question_bank")
    .select("id, question_text, category, difficulty")
    .eq("category", category.value)
    .eq("difficulty", difficulty.value)
    .not("question_text", "ilike", "IDE database demo%")
    .order("id");

  if (request !== requestNumber) return;

  if (error) {
    questionText.textContent = "Unable to load questions.";
    status.textContent = error.message;
    return;
  }

  questions = data || [];
  currentIndex = 0;
  displayQuestion();
}

// Display the current question
function displayQuestion() {
  if (questions.length === 0) {
    questionText.textContent = "No questions found.";
    status.textContent = "Try another category or difficulty.";
    return;
  }

  const question = questions[currentIndex];

  questionText.textContent = question.question_text;
  questionLabel.textContent =
    question.category + " - " + question.difficulty;

  status.textContent =
    "Question " + (currentIndex + 1) + " of " + questions.length;

  nextButton.disabled = questions.length < 2;
  finishButton.disabled = false;
}

// Move to the next question
nextButton.addEventListener("click", () => {
  if (questions.length === 0) return;

  currentIndex = (currentIndex + 1) % questions.length;
  displayQuestion();
  answer.value = "";
});

// Reload questions when filters change
category.addEventListener("change", () => {
  answer.value = "";
  loadQuestions();
});

difficulty.addEventListener("change", () => {
  answer.value = "";
  loadQuestions();
});

// Preserve existing answer submission functionality
finishButton.addEventListener("click", () => {
  sessionStorage.setItem("viewprep:lastAnswer", answer.value.trim());
  window.location.href = "feedback.html";
});


loadQuestions();

