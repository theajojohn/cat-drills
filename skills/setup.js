// The list on the first screen. A game's own file, skills/<id>.js, is loaded
// only when someone picks it.
//
// To add a game: add a line here, then make its file. The file sets
// SKILLS["<id>"] to an object with make(index), which returns one new question.
// index is the question's place in the round, starting at 0.
// A question has the text to show, the answer, and the steps to ask after a miss.
// Each step has its own text and answer; the last step gives the sum's answer.
// Put "\n" in a text to show the numbers one below the other.
const SKILL_LIST = [
  { id: "add-two", name: "Add two numbers", example: "78 + 86" },
  { id: "add-list", name: "Add a long list", example: "44 + 18 + 64" },
  { id: "add-big", name: "Add big numbers in parts", example: "2436 + 1523 + 3347" },
  { id: "subtract", name: "Subtract by counting up", example: "95 − 39" },
  { id: "multiply", name: "Multiply by splitting", example: "34 × 12" },
  { id: "near-100", name: "Multiply close to 100", example: "97 × 96" },
  { id: "squares", name: "Multiply using squares", example: "18 × 22" },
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
