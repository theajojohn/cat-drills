// Falling games: one sum falls at a time, and the ones you miss pile up.
// This file knows nothing about the sums. The game's file, skills/<id>.js, sets:
//   falling  true
//   make(limits)  returns one sum, { text, answer }; the answer is a whole number
//   limits   optional list of { name, from, to } that the player can change;
//            folded: true hides the two boxes behind a Change button
//   wrongAnswers(sum)  optional; returns two wrong answers. With it, the player
//            can pick Tap (three answers to choose from) or Type before the game
// Seconds to fall from the top to the floor at the start. The player picks one.
const SPEEDS = { Slow: 15, Medium: 10, Fast: 6 };
const FASTER_EVERY = 5; // right answers before the sums fall faster
const FASTER_BY = 0.95; // each time, the seconds are multiplied by this
const FASTEST_SECONDS = 3;
const ROWS = 8; // how many blocks fit in the height of the screen
const PILE_LIMIT = 6; // the game ends when this many are in the pile
const CLEAR_AFTER = 3; // right answers in a row that clear the lowest block
const TAP_GUARD_MS = 250; // a double tap must not answer the next sum too

let speed = "Medium";
let answerBy = "Tap"; // Tap or Type, for games with wrongAnswers
let fallingSum = null; // { text, answer, block, row }, and choices when tapping
let choicesShownAt = 0;
let fallingTyped = "";
let pile = []; // blocks on the floor, lowest first
let missedSums = [];
let fallingScore = 0;
let inARow = 0;
let lastFrame = 0;
let frameId = 0;
let wrongTimer = 0;

// The screen before a falling game: number limits and Tap or Type,
// if it has them, and speed.
function openFalling() {
  state = "limits";
  $("limits-title").textContent = SKILL_LIST.find((option) => SKILLS[option.id] === skill).name;
  $("limit-list").replaceChildren(...(skill.limits ?? []).map(makeLimitRow));
  showPicks("answer-by", ["Tap", "Type"], answerBy, (name) => { answerBy = name; });
  $("answer-by").hidden = !skill.wrongAnswers;
  showPicks("speeds", Object.keys(SPEEDS), speed, (name) => { speed = name; });
  showScreen("limits");
  window.scrollTo(0, 0);
}

// A row of buttons with one picked.
function showPicks(id, names, picked, onPick) {
  $(id).replaceChildren(...names.map((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.setAttribute("aria-pressed", name === picked);
    button.addEventListener("click", () => {
      onPick(name);
      for (const other of $(id).children) other.setAttribute("aria-pressed", other === button);
    });
    return button;
  }));
}

function makeLimitRow(limit) {
  limit.first ??= { from: limit.from, to: limit.to };
  const row = document.createElement("div");
  const name = document.createElement("b");
  const boxes = document.createElement("div");
  row.className = "limit";
  boxes.className = "boxes";
  name.textContent = limit.name;
  boxes.append(makeLimitBox(limit, "from"), "to", makeLimitBox(limit, "to"));
  row.append(name, boxes);
  if (limit.folded) {
    const change = document.createElement("button");
    change.type = "button";
    change.textContent = "Change";
    name.textContent += `: ${limit.from} to ${limit.to}`;
    boxes.hidden = true;
    change.addEventListener("click", () => {
      name.textContent = limit.name;
      boxes.hidden = false;
      change.remove();
      boxes.querySelector("input").focus();
    });
    row.append(change);
  }
  return row;
}

function makeLimitBox(limit, end) {
  const box = document.createElement("input");
  box.inputMode = "numeric";
  box.maxLength = 3;
  box.autocomplete = "off";
  box.value = limit[end];
  box.setAttribute("aria-label", `${limit.name}, ${end}`);
  box.addEventListener("focus", () => box.select());
  box.addEventListener("input", () => {
    box.value = box.value.replace(/[^0-9]/g, "");
    // An empty box goes back to the number the game came with.
    limit[end] = box.value === "" ? limit.first[end] : Number(box.value);
  });
  return box;
}

function isTapping() {
  return Boolean(skill.wrongAnswers) && answerBy === "Tap";
}

function startFalling() {
  for (const limit of skill.limits ?? []) {
    if (limit.from > limit.to) [limit.from, limit.to] = [limit.to, limit.from];
  }
  state = "falling";
  pile = [];
  missedSums = [];
  fallingScore = 0;
  inARow = 0;
  fallingSum = null;
  $("field").querySelectorAll(".block").forEach((block) => block.remove());
  $("pile-line").style.top = `${((ROWS - PILE_LIMIT) / ROWS) * 100}%`;
  $("falling-score").textContent = "Score 0";
  $("falling-answer").hidden = isTapping();
  $("falling-keypad").hidden = isTapping();
  $("falling-choices").hidden = !isTapping();
  showScreen("falling");
  dropNext();
  cancelAnimationFrame(frameId);
  lastFrame = performance.now();
  frameId = requestAnimationFrame(moveBlock);
}

function dropNext() {
  const lastText = fallingSum?.text;
  let sum;
  let tries = 0;
  // Not the same sum twice running, unless the limits leave only one.
  do sum = skill.make(skill.limits);
  while (sum.text === lastText && ++tries < 20);
  const block = document.createElement("div");
  block.className = "block";
  block.style.height = `${100 / ROWS}%`;
  block.style.top = "0%";
  block.textContent = sum.text;
  $("field").append(block);
  fallingSum = { ...sum, block, row: 0 };
  showTyped("");
  if (isTapping()) showFallingChoices();
}

// Three answers in random order.
function showFallingChoices() {
  const choices = [fallingSum.answer, ...skill.wrongAnswers(fallingSum)];
  for (let i = choices.length - 1; i > 0; i--) {
    const j = randomBetween(0, i);
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  fallingSum.choices = choices;
  choicesShownAt = performance.now();
  $("falling-choices").replaceChildren(...choices.map((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => tapFallingChoice(choice));
    return button;
  }));
}

// A wrong tap is a miss at once, so tapping all three doesn't help.
function tapFallingChoice(choice) {
  if (state !== "falling" || $("leave-dialog").open) return;
  if (performance.now() - choicesShownAt < TAP_GUARD_MS) return;
  if (choice === fallingSum.answer) burstBlock();
  else landBlock();
}

function fallSeconds() {
  const timesFaster = Math.floor(fallingScore / FASTER_EVERY);
  return Math.max(SPEEDS[speed] * FASTER_BY ** timesFaster, FASTEST_SECONDS);
}

function moveBlock(now) {
  if (state !== "falling") return;
  // The cap stops a jump after the phone was locked or the tab was hidden.
  const seconds = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  // The game waits while the "Leave this round?" box is open.
  if (!$("leave-dialog").open) {
    const floor = ROWS - 1 - pile.length;
    fallingSum.row = Math.min(fallingSum.row + (seconds * (ROWS - 1)) / fallSeconds(), floor);
    fallingSum.block.style.top = `${(fallingSum.row / ROWS) * 100}%`;
    if (fallingSum.row === floor) landBlock();
  }
  if (state === "falling") frameId = requestAnimationFrame(moveBlock);
}

// A missed sum stays in the pile with its answer.
function landBlock() {
  const { text, answer, block } = fallingSum;
  block.textContent = `${text} = ${answer}`;
  block.classList.add("landed");
  block.style.top = `${((ROWS - 1 - pile.length) / ROWS) * 100}%`;
  pile.push(block);
  missedSums.push(block.textContent);
  inARow = 0;
  if (pile.length === PILE_LIMIT) endFalling();
  else dropNext();
}

function burstBlock() {
  removeBlock(fallingSum.block);
  fallingScore += 1;
  $("falling-score").textContent = `Score ${fallingScore}`;
  inARow += 1;
  if (inARow === CLEAR_AFTER) {
    inARow = 0;
    clearLowest();
  }
  dropNext();
}

function clearLowest() {
  if (pile.length === 0) return;
  removeBlock(pile.shift());
  pile.forEach((block, i) => {
    block.style.top = `${((ROWS - 1 - i) / ROWS) * 100}%`;
  });
}

function removeBlock(block) {
  block.classList.add("burst");
  setTimeout(() => block.remove(), 250);
}

function endFalling() {
  state = "end";
  $("score").textContent = `Score ${fallingScore}`;
  $("missed-sums").replaceChildren(...missedSums.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));
  $("missed-box").hidden = false;
  showScreen("end");
}

function showTyped(text) {
  clearTimeout(wrongTimer);
  fallingTyped = text;
  $("falling-answer").textContent = text;
  $("falling-answer").className = "answer";
}

// There is no OK key: the answer is checked once it has enough digits.
function pressFallingKey(key) {
  if (state !== "falling" || $("leave-dialog").open) return;
  if (isTapping()) {
    // On a computer keyboard, 1, 2 and 3 pick an answer.
    const choice = fallingSum.choices[Number(key) - 1];
    if (choice !== undefined) tapFallingChoice(choice);
    return;
  }
  if (key === "Backspace") return showTyped(fallingTyped.slice(0, -1));
  if (!/^[0-9]$/.test(key)) return;
  showTyped(fallingTyped + key);
  if (fallingTyped.length < String(fallingSum.answer).length) return;
  if (Number(fallingTyped) === fallingSum.answer) return burstBlock();
  // Wrong: show it crossed out for a moment. The next key starts afresh.
  fallingTyped = "";
  $("falling-answer").classList.add("wrong");
  wrongTimer = setTimeout(() => showTyped(""), 500);
}

$("limits-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.activeElement.blur();
  startFalling();
});
$("limits-home").addEventListener("click", chooseGame);
$("falling-home").addEventListener("click", () => $("leave-dialog").showModal());
$("falling-keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) pressFallingKey(button.dataset.key);
});
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  pressFallingKey(event.key);
});
