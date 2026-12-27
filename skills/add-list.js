SKILLS.addList = {
  name: "Add a long list",
  example: "44 + 18 + 64",
  make(index) {
    // The first seven sums have three numbers, the last three have four.
    const numbers = Array.from({ length: index < 7 ? 3 : 4 }, () => randomBetween(11, 99));
    let answer = 0;
    const totals = numbers.map((n) => (answer += n));
    return {
      text: numbers.join("\n+ "),
      stacked: true,
      answer,
      worked: `Totals: ${totals.join(" → ")}`,
    };
  },
};
