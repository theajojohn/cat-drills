SKILLS["add-two"] = {
  make() {
    // Two-digit numbers that cross 100, with no easy round numbers.
    let a, b;
    do {
      a = randomBetween(21, 99);
      b = randomBetween(21, 99);
    } while (a + b <= 100 || a % 10 === 0 || b % 10 === 0);
    // Add the units of the second number first, then its tens.
    const units = b % 10;
    const tens = b - units;
    return {
      text: `${a} + ${b}`,
      answer: a + b,
      steps: [
        { text: `${a} + ${units}`, answer: a + units },
        { text: `${a + units} + ${tens}`, answer: a + b },
      ],
    };
  },
};
