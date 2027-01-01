SKILLS["falling-multiply"] = {
  falling: true,
  limits: [
    { name: "First number", from: 2, to: 19 },
    { name: "Second number", from: 1, to: 9, folded: true },
  ],
  make([first, second]) {
    const a = randomBetween(first.from, first.to);
    const b = randomBetween(second.from, second.to);
    return { text: `${a} × ${b}`, answer: a * b, a, b };
  },
  // Near misses. For 17 × 6 = 102: a neighbour in a table, like 119 or 96,
  // and one with the same last digit, 92 or 112.
  wrongAnswers({ a, b, answer }) {
    const fits = (number) => number > 0 && number !== answer;
    const pick = (numbers) => numbers[randomBetween(0, numbers.length - 1)];
    const neighbours = [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b].filter(fits);
    const first = pick(neighbours.length ? neighbours : [answer + 1]);
    // 12 is no near miss for 2, so small answers get a close number instead.
    const close = answer > 20 ? [answer - 10, answer + 10] : [answer - 2, answer - 1, answer + 1, answer + 2];
    const second = pick(close.filter((number) => fits(number) && number !== first));
    return [first, second];
  },
};
