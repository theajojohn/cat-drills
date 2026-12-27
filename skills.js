// Each skill has a name, an example, and a make(index) that returns one new
// question. index is the question's place in the round, starting at 0.
// A question has the text to show, the answer, and the worked line for a miss.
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
      const text = `${a} + ${b}`;
      return { text, answer: a + b, worked: `${text} = ${a + b}` };
    },
  },

  addList: {
    name: "Add a long list",
    example: "44 + 18 + 64",
    make(index) {
      // The first seven sums have three numbers, the last three have four.
      const numbers = Array.from({ length: index < 7 ? 3 : 4 }, () => randomBetween(11, 99));
      let answer = 0;
      const totals = numbers.map((n) => (answer += n));
      return {
        text: numbers.join("\n+ "),
        stacked: true,
        answer,
        worked: `Totals: ${totals.join(" → ")}`,
      };
    },
  },

  addBig: {
    name: "Add big numbers in parts",
    example: "2436 + 1523 + 3347",
    make(index) {
      // The first five sums have two numbers, the rest have three.
      const numbers = Array.from({ length: index < 5 ? 2 : 3 }, () =>
        1000 * randomBetween(1, 9) + 100 * randomBetween(1, 9) + randomBetween(11, 99));
      const total = (part) => numbers.reduce((sum, n) => sum + part(n), 0);
      const thousands = total((n) => n - (n % 1000));
      const hundreds = total((n) => (n % 1000) - (n % 100));
      const lastTwo = total((n) => n % 100);
      const answer = thousands + hundreds + lastTwo;
      return {
        text: numbers.join("\n+ "),
        stacked: true,
        answer,
        worked: `${thousands} + ${hundreds} + ${lastTwo} = ${answer}`,
      };
    },
  },
};
