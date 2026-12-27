SKILLS["near-100"] = {
  make(index) {
    // Both numbers are 2 to 9 below 100. In the last three sums, one is 11 to 15 below.
    let c, d;
    do {
      c = randomBetween(2, 9);
      d = index < 7 ? randomBetween(2, 9) : randomBetween(11, 15);
    } while (c === d || c * d > 99);
    const a = 100 - c;
    const b = 100 - d;
    // First digits: one number minus the other's distance. Last two: the distances multiplied.
    const first = a - d;
    return {
      text: `${a} × ${b}`,
      answer: a * b,
      steps: [
        { text: `100 − ${a}`, answer: c },
        { text: `100 − ${b}`, answer: d },
        { text: `${a} − ${d}`, answer: first },
        { text: `${c} × ${d}`, answer: c * d },
        { text: `${first * 100} + ${c * d}`, answer: a * b },
      ],
    };
  },
};
