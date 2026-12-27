SKILLS.addBig = {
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
};
