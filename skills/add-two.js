SKILLS.addTwo = {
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
};
