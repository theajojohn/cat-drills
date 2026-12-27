// Each skill has a name, an example, and a make() that returns one new question.
// To add a skill later, add another entry here.
function randomBetween(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

const SKILLS = {
  addTwo: {
    name: "Add two numbers",
    example: "78 + 86",
    make() {
      // Two-digit numbers that cross 100, with no easy round numbers.
      let a, b;
      do {
        a = randomBetween(21, 99);
        b = randomBetween(21, 99);
      } while (a + b <= 100 || a % 10 === 0 || b % 10 === 0);
      return { text: `${a} + ${b}`, answer: a + b };
    },
  },
};
