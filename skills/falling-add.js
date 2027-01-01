SKILLS["falling-add"] = {
  falling: true,
  limits: [
    { name: "First number", from: 10, to: 99 },
    { name: "Second number", from: 1, to: 9, folded: true },
  ],
  make([first, second]) {
    const a = randomBetween(first.from, first.to);
    const b = randomBetween(second.from, second.to);
    return { text: `${a} + ${b}`, answer: a + b, a, b };
  },
  // Near misses for 47 + 8 = 55: 45 (forgot to carry), 54 or 56 (units slip),
  // and 44 or 46 (both). Two of the three are used, at random, so the right
  // answer can't be spotted from how the options look.
  wrongAnswers({ a, b, answer }) {
    const carries = (a % 10) + (b % 10) > 9;
    const tens = carries && answer > 11 ? -10 : 10;
    const units = answer > 1 && Math.random() < 0.5 ? -1 : 1;
    const wrong = [answer + tens, answer + units, answer + tens + units];
    wrong.splice(randomBetween(0, 2), 1);
    return wrong;
  },
};
