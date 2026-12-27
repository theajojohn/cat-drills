// The list on the first screen. A game's own file, skills/<id>.js, is loaded
// only when someone picks it.
//
// To add a game: add a line here, then make its file. The file sets
// SKILLS["<id>"] to an object with make(index), which returns one new question.
// index is the question's place in the round, starting at 0.
// A question has the text to show, the answer, and the steps to ask after a miss.
// Each step has its own text and answer; the last step gives the sum's answer.
// Put "\n" in a text to show the numbers one below the other.
//
// A question or step can also have:
//   hint     a small line under the text
//   unit     shown after the answer, like "%"
//   point    true to show a "." key, for decimal answers
//   choices  two answers to tap instead of the keypad; answer is one of them
//   turn     "Rise" or "Fall": those two keys replace OK, and the tapped one must match
//
// Falling games work differently: see the top of falling.js.
const SKILL_LIST = [
  { heading: "Add and subtract" },
  { id: "add-two", name: "Add two numbers", example: "78 + 86" },
  { id: "add-list", name: "Add a long list", example: "44 + 18 + 64" },
  { id: "add-big", name: "Add big numbers in parts", example: "2436 + 1523 + 3347" },
  { id: "subtract", name: "Subtract by counting up", example: "95 − 39" },
  { heading: "Multiply" },
  { id: "multiply", name: "Multiply by splitting", example: "34 × 12" },
  { id: "near-100", name: "Multiply close to 100", example: "97 × 96" },
  { id: "squares", name: "Multiply using squares", example: "18 × 22" },
  { heading: "Ratios" },
  { id: "fraction", name: "Fractions to percentages", example: "47/72 is about 65%" },
  { id: "compare", name: "Which ratio is bigger?", example: "11/18 or 13/17" },
  { id: "ratio-change", name: "Change in a ratio", example: "20/60 to 24/50" },
  { heading: "Squares, cubes and roots" },
  { id: "fast-squares", name: "Fast squares", example: "57²" },
  { id: "cubes", name: "Cubes", example: "23³" },
  { id: "roots", name: "Square and cube roots", example: "√1764" },
  { heading: "Falling sums" },
  { id: "falling-add", name: "Falling addition", example: "47 + 8" },
  { id: "falling-multiply", name: "Falling multiplication", example: "17 × 6" },
];

// Loaded games, by id.
const SKILLS = {};

// Game files use the same ?v= number as this file, so versions never mix.
const VERSION = new URL(document.currentScript.src).search;

function loadSkill(id) {
  if (SKILLS[id]) return Promise.resolve(SKILLS[id]);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `skills/${id}.js${VERSION}`;
    script.onload = () => resolve(SKILLS[id]);
    script.onerror = () => {
      script.remove();
      reject(new Error(`Could not load ${id}`));
    };
    document.head.append(script);
  });
}

function randomBetween(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

// False when a number is too close to a half to round with confidence.
function clearlyRounds(number) {
  return Math.abs((number % 1) - 0.5) > 0.15;
}
