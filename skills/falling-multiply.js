SKILLS["falling-multiply"] = {
  falling: true,
  limits: [
    { name: "First number", from: 2, to: 19 },
    { name: "Second number", from: 1, to: 9, folded: true },
  ],
  make([first, second]) {
    const a = randomBetween(first.from, first.to);
    const b = randomBetween(second.from, second.to);
    return { text: `${a} × ${b}`, answer: a * b };
  },
};
