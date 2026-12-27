const ROUND_LENGTH = 10;
const RIGHT_PAUSE_MS = 600;
const MAX_DIGITS = 4;

const skill = SKILLS.addTwo;
const $ = (id) => document.getElementById(id);

let questions = [];
let results = [];
let typed = "";
let state = "start"; // start, typing, right, wrong, end

function showScreen(id) {
  for (const name of ["start", "play", "end"]) $(name).hidden = name !== id;
}

function makeRound() {
  const round = [];
  while (round.length < ROUND_LENGTH) {
    const question = skill.make();
    if (!round.some((q) => q.text === question.text)) round.push(question);
  }
  return round;
}

function startRound() {
  questions = makeRound();
  results = [];
  showScreen("play");
  showQuestion();
}

function showQuestion() {
  state = "typing";
  typed = "";
  $("sum").textContent = questions[results.length].text;
  $("count").textContent = `${results.length + 1} of ${ROUND_LENGTH}`;
  $("answer").textContent = "";
  $("answer").className = "answer";
  $("feedback").textContent = "";
  $("keypad").hidden = false;
  $("next-button").hidden = true;
  showDots();
}

function showDots() {
  $("dots").replaceChildren(...questions.map((_, i) => {
    const dot = document.createElement("i");
    if (i < results.length) dot.className = results[i] ? "right" : "wrong";
    return dot;
  }));
}

function checkAnswer() {
  if (typed === "") return;
  const question = questions[results.length];
  const isRight = Number(typed) === question.answer;
  results.push(isRight);
  showDots();
  $("answer").classList.add(isRight ? "right" : "wrong");
  if (isRight) {
    state = "right";
    $("feedback").textContent = "Correct";
    setTimeout(goOn, RIGHT_PAUSE_MS);
  } else {
    state = "wrong";
    $("feedback").textContent = `${question.text} = ${question.answer}`;
    $("keypad").hidden = true;
    $("next-button").hidden = false;
  }
}

function goOn() {
  if (results.length < ROUND_LENGTH) {
    showQuestion();
  } else {
    state = "end";
    $("score").textContent = `${results.filter(Boolean).length} out of ${ROUND_LENGTH}`;
    showScreen("end");
  }
}

function pressKey(key) {
  if (state !== "typing") return;
  if (key === "Enter") return checkAnswer();
  if (key === "Backspace") typed = typed.slice(0, -1);
  else if (/^[0-9]$/.test(key) && typed.length < MAX_DIGITS) typed += key;
  $("answer").textContent = typed;
}

$("skill-name").textContent = skill.name;
$("skill-example").textContent = skill.example;
$("start-button").addEventListener("click", startRound);
$("again-button").addEventListener("click", startRound);
$("next-button").addEventListener("click", goOn);
$("keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) pressKey(button.dataset.key);
});

// A computer keyboard works too.
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Enter") {
    event.preventDefault();
    if (state === "typing") pressKey("Enter");
    else if (state === "wrong") goOn();
    else if (state === "start" || state === "end") startRound();
  } else {
    pressKey(event.key);
  }
});
