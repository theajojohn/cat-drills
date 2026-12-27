SKILLS["subtract"] = {
  make(index) {
    // The first seven sums are two-digit, and the units always cross a ten.
    // The last three start above 100, with an answer below 100.
    let a, b;
    if (index < 7) {
      do {
        a = randomBetween(31, 98);
        b = randomBetween(12, 79);
      } while (a - b < 12 || a % 10 >= b % 10);
    } else {
      do {
        a = randomBetween(111, 179);
        b = randomBetween(31, 98);
      } while (a - b < 12 || a - b > 99 || b % 10 === 0);
    }
    // Count up from the smaller number: stop at a round number, then finish.
    const stop = index < 7 ? Math.ceil(b / 10) * 10 : 100;
    return {
      text: `${a} − ${b}`,
      answer: a - b,
      steps: [
        { text: `${b} to ${stop}`, answer: stop - b },
        { text: `${stop} to ${a}`, answer: a - stop },
        { text: `${stop - b} + ${a - stop}`, answer: a - b },
      ],
    };
  },
};
