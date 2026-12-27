SKILLS["falling-add"] = {
  falling: true,
  limits: [
    { name: "First number", from: 10, to: 99 },
    { name: "Second number", from: 1, to: 9, folded: true },
  ],
  make([first, second]) {
    const a = randomBetween(first.from, first.to);
    const b = randomBetween(second.from, second.to);
    return { text: `${a} + ${b}`, answer: a + b };
  },
};
