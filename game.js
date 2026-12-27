const ROUND_LENGTH = 10;
const RIGHT_PAUSE_MS = 600;
const MAX_DIGITS = 5;

const $ = (id) => document.getElementById(id);

let skill = null;
let questions = [];
let results = [];
let typed = "";
let nextTimer = 0;
let state = "start"; // start, loading, typing, right, wrong, end

function showScreen(id) {
  for (const name of ["start", "play", "end"]) $(name).hidden = name !== id;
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
    startRound();
  } catch {
    state = "start";
    $("pick").textContent = "Could not load the game. Check your internet and tap again.";
  }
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
  showQuestion();
}

function showQuestion() {
  state = "typing";
  typed = "";
  const question = questions[results.length];
  $("sum").textContent = question.text;
  $("sum").classList.toggle("stacked", Boolean(question.stacked));
  $("sum").classList.toggle("tall", question.text.split("\n").length > 3);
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
    nextTimer = setTimeout(goOn, RIGHT_PAUSE_MS);
  } else {
    state = "wrong";
    $("feedback").textContent = question.worked;
    $("keypad").hidden = true;
    $("next-button").hidden = false;
  }
}

function goOn() {
  if (results.length < ROUND_LENGTH) {
    showQuestion();
  } else {
    state = "end";
    $("leave-dialog").close();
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

for (const option of SKILL_LIST) {
  const button = document.createElement("button");
  const name = document.createElement("b");
  const example = document.createElement("span");
  name.textContent = option.name;
  example.textContent = option.example;
  button.append(name, example);
  button.addEventListener("click", () => openGame(option.id));
  $("skills").append(button);
}
$("again-button").addEventListener("click", startRound);
$("choose-button").addEventListener("click", chooseGame);
$("home-button").addEventListener("click", () => $("leave-dialog").showModal());
$("stay-button").addEventListener("click", () => $("leave-dialog").close());
$("leave-button").addEventListener("click", chooseGame);
$("next-button").addEventListener("click", goOn);
$("keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) pressKey(button.dataset.key);
});

// A computer keyboard works too.
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  if (state === "start" || state === "loading" || $("leave-dialog").open) return;
  if (state === "end" && document.activeElement.tagName === "BUTTON") return;
  if (event.key === "Enter") {
    event.preventDefault();
    if (state === "typing") pressKey("Enter");
    else if (state === "wrong") goOn();
    else if (state === "end") startRound();
  } else {
    pressKey(event.key);
  }
});
