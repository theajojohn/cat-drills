SKILLS["add-big"] = {
  make(index) {
    // The first five sums have two numbers, the rest have three.
    const numbers = Array.from({ length: index < 5 ? 2 : 3 }, () =>
      1000 * randomBetween(1, 9) + 100 * randomBetween(1, 9) + randomBetween(11, 99));
    const add = (parts) => ({
      text: parts.join("\n+ "),
      answer: parts.reduce((sum, n) => sum + n, 0),
    });
    const thousands = add(numbers.map((n) => n - (n % 1000)));
    const hundreds = add(numbers.map((n) => (n % 1000) - (n % 100)));
    const lastTwo = add(numbers.map((n) => n % 100));
    const all = add([thousands.answer, hundreds.answer, lastTwo.answer]);
    return {
      ...add(numbers),
      steps: [thousands, hundreds, lastTwo, all],
    };
  },
};
