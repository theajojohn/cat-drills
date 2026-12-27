// Loaded before the games. Each game file adds itself to SKILLS.
//
// A game has a name, an example, and a make(index) that returns one new
// question. index is the question's place in the round, starting at 0.
// A question has the text to show, the answer, and the worked line for a miss.
// Set stacked to true to show the numbers one below the other.
//
// To add a game: make a new file in this folder, then add its line to index.html.
const SKILLS = {};

function randomBetween(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}
