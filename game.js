const ROUND_LENGTH = 10;
const PAUSE_MS = 600;
const MAX_DIGITS = 5;

const $ = (id) => document.getElementById(id);

let skill = null;
let questions = [];
let results = [];
let current = null; // the sum or small step on screen
let steps = []; // small steps for a missed sum, empty when no help is on
let stepIndex = 0;
let typed = "";
let tappedTurn = ""; // Rise or Fall, for sums that ask for one
let nextTimer = 0;
let state = "start"; // start, loading, typing, right, missed, wrong, end, and limits, falling (falling.js)

function showScreen(id) {
  for (const name of ["start", "play", "limits", "falling", "end"]) $(name).hidden = name !== id;
}

function makeRound() {
  const round = [];
  while (round.length < ROUND_LENGTH) {
    const question = skill.make(round.length);
    if (!round.some((q) => q.text === question.text)) round.push(question);
  }
  return round;
}

async function openGame(id) {
  if (state !== "start") return;
  state = "loading";
  $("pick").textContent = "Loading…";
  try {
    skill = await loadSkill(id);
    playSkill();
  } catch {
    state = "start";
    $("pick").textContent = "Could not load the game. Check your internet and tap again.";
    window.scrollTo(0, 0);
  }
}

// Falling games run in falling.js, all others here.
function playSkill() {
  if (skill.falling) openFalling();
  else startRound();
}

function playAgain() {
  if (skill.falling) startFalling();
  else startRound();
}

function chooseGame() {
  clearTimeout(nextTimer);
  $("leave-dialog").close();
  state = "start";
  $("pick").textContent = "Pick a game to start";
  showScreen("start");
}

function startRound() {
  questions = makeRound();
  results = [];
  showScreen("play");
  showNextSum();
}

function showNextSum() {
  steps = [];
  $("missed").hidden = true;
  $("count").textContent = `${results.length + 1} of ${ROUND_LENGTH}`;
  showQuestion(questions[results.length]);
  showDots();
}

// After a miss, the sum is asked again in small steps.
function startSteps() {
  steps = current.steps;
  stepIndex = 0;
  const text = current.text.replaceAll("\n", " ");
  $("missed").textContent = current.choices ? `Not ${typed}` : `${text} is not ${withUnit(Number(typed), tappedTurn)}`;
  $("missed").hidden = false;
  showStep();
}

function showStep() {
  showQuestion(steps[stepIndex]);
  $("feedback").textContent = `Step ${stepIndex + 1} of ${steps.length}`;
}

// Shows a sum or a small step, ready for an answer.
function showQuestion(question) {
  state = "typing";
  typed = "";
  tappedTurn = "";
  current = question;
  $("sum").textContent = question.text;
  $("sum").classList.toggle("stacked", question.text.includes("\n"));
  $("sum").classList.toggle("tall", question.text.split("\n").length > 3);
  // Text too wide for the screen gets a smaller size.
  $("sum").classList.remove("long");
  $("sum").classList.toggle("long", $("sum").offsetWidth > $("sum").parentElement.clientWidth);
  $("hint").textContent = question.hint ?? "";
  $("hint").hidden = !question.hint;
  $("answer").textContent = "";
  $("answer").className = "answer";
  $("feedback").textContent = "";
  $("answer").hidden = Boolean(question.choices);
  $("keypad").hidden = Boolean(question.choices);
  $("point-key").hidden = !question.point;
  $("ok-key").hidden = Boolean(question.turn);
  for (const key of document.querySelectorAll(".turn")) key.hidden = !question.turn;
  showChoices(question.choices ?? []);
  $("next-button").hidden = true;
}

// Two answers to tap, in place of the keypad.
function showChoices(choices) {
  $("choices").hidden = choices.length === 0;
  $("choices").replaceChildren(...choices.map((choice) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.addEventListener("click", () => pressChoice(choice));
    return button;
  }));
}

// The answer as shown on screen, like "12% fall".
function withUnit(answer, turn = "") {
  return `${answer}${current.unit ?? ""} ${turn.toLowerCase()}`.trim();
}

function showDots() {
  $("dots").replaceChildren(...questions.map((_, i) => {
    const dot = document.createElement("i");
    if (i < results.length) dot.className = results[i] ? "right" : "wrong";
    return dot;
  }));
}

function checkAnswer() {
  if (typed === "" || typed === ".") return;
  const isRight = current.choices
    ? typed === current.answer
    : Number(typed) === current.answer && tappedTurn === (current.turn ?? "");
  const isStep = steps.length > 0;
  if (!isStep) {
    // Only the first try counts for the score.
    results.push(isRight);
    showDots();
  }
  $("answer").classList.add(isRight ? "right" : "wrong");
  if (current.choices) {
    $("choices").children[current.choices.indexOf(typed)].className = isRight ? "right" : "wrong";
  }
  if (isRight) {
    state = "right";
    $("feedback").textContent = "Correct";
    nextTimer = setTimeout(goOn, PAUSE_MS);
  } else if (!isStep) {
    state = "missed";
    nextTimer = setTimeout(startSteps, PAUSE_MS);
  } else {
    state = "wrong";
    $("feedback").textContent = current.choices
      ? `Answer: ${current.answer}`
      : `${current.text.replaceAll("\n", " ")} = ${withUnit(current.answer, current.turn)}`;
    $("keypad").hidden = true;
    $("choices").hidden = true;
    $("next-button").hidden = false;
  }
}

function goOn() {
  stepIndex += 1;
  if (stepIndex < steps.length) showStep();
  else finishSum();
}

// Goes to the next sum. A sum skipped before its first try counts as a miss.
function skipSum() {
  if (state === "typing" && steps.length === 0) results.push(false);
  finishSum();
}

function finishSum() {
  clearTimeout(nextTimer);
  if (results.length < ROUND_LENGTH) {
    showNextSum();
  } else {
    state = "end";
    $("leave-dialog").close();
    $("score").textContent = `${results.filter(Boolean).length} out of ${ROUND_LENGTH}`;
    $("missed-box").hidden = true;
    showScreen("end");
  }
}

function pressKey(key) {
  if (state !== "typing" || current.choices) return;
  if (key === "Enter") return current.turn ? undefined : checkAnswer();
  if (key === "Rise" || key === "Fall") return pressTurn(key);
  if (key === "Backspace") typed = typed.slice(0, -1);
  else if (/^[0-9]$/.test(key) && typed.length < MAX_DIGITS) typed += key;
  else if (key === "." && current.point && !typed.includes(".")) typed += key;
  $("answer").textContent = typed && withUnit(typed);
}

function pressTurn(turn) {
  if (!current.turn || typed === "") return;
  tappedTurn = turn;
  $("answer").textContent = withUnit(typed, turn);
  checkAnswer();
}

function pressChoice(choice) {
  if (state !== "typing") return;
  typed = choice;
  checkAnswer();
}

for (const option of SKILL_LIST) {
  if (option.heading) {
    const heading = document.createElement("h2");
    heading.textContent = option.heading;
    $("skills").append(heading);
    continue;
  }
  const button = document.createElement("button");
  const name = document.createElement("b");
  const example = document.createElement("span");
  name.textContent = option.name;
  example.textContent = option.example;
  button.append(name, example);
  button.addEventListener("click", () => openGame(option.id));
  $("skills").append(button);
}
$("again-button").addEventListener("click", playAgain);
$("choose-button").addEventListener("click", chooseGame);
$("home-button").addEventListener("click", () => $("leave-dialog").showModal());
$("stay-button").addEventListener("click", () => $("leave-dialog").close());
$("leave-button").addEventListener("click", chooseGame);
$("next-button").addEventListener("click", goOn);
$("skip-button").addEventListener("click", skipSum);
$("keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) pressKey(button.dataset.key);
});

// A computer keyboard works too.
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (["start", "loading", "limits", "falling"].includes(state) || $("leave-dialog").open) return;
  if (state === "end" && document.activeElement.tagName === "BUTTON") return;
  if (state === "typing" && current.choices) {
    // 1 and 2 pick an answer. Enter works on the button in focus.
    const choice = current.choices[Number(event.key) - 1];
    if (choice) pressChoice(choice);
    return;
  }
  const turn = { r: "Rise", f: "Fall" }[event.key.toLowerCase()];
  if (turn) return pressKey(turn);
  if (event.key === "Enter") {
    event.preventDefault();
    if (state === "typing") pressKey("Enter");
    else if (state === "wrong") goOn();
    else if (state === "end") playAgain();
  } else {
    pressKey(event.key);
  }
});
