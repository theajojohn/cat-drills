SKILLS["cubes"] = {
  make(index) {
    // Small numbers first. Only the last sum goes past 30.
    const [min, max] = index < 4 ? [11, 15] : index < 7 ? [16, 23] : index < 9 ? [24, 29] : [31, 36];
    let n;
    do n = randomBetween(min, max);
    while (n % 10 === 0);
    const a = Math.floor(n / 10);
    const b = n % 10;
    // Four parts, then carry from the right.
    const parts = [a * a * a, 3 * a * a * b, 3 * a * b * b, b * b * b];
    const steps = [
      { text: `${a} × ${a} × ${a}`, hint: "Part 1 of 4", answer: parts[0] },
      { text: `3 × ${a * a * b}`, hint: `Part 2 of 4: ${a} × ${a} × ${b} = ${a * a * b}, three times`, answer: parts[1] },
      { text: `3 × ${a * b * b}`, hint: `Part 3 of 4: ${a} × ${b} × ${b} = ${a * b * b}, three times`, answer: parts[2] },
      { text: `${b} × ${b} × ${b}`, hint: "Part 4 of 4", answer: parts[3] },
    ];
    const digits = [];
    let total = parts[3];
    for (const part of [parts[2], parts[1], parts[0]]) {
      const carry = Math.floor(total / 10);
      digits.unshift(total % 10);
      if (carry > 0) {
        steps.push({ text: `${part} + ${carry}`, hint: `${total}: write ${total % 10}, carry ${carry}`, answer: part + carry });
      }
      total = part + carry;
    }
    steps.push({ text: [total, ...digits].join(", "), hint: "Write them side by side", answer: n * n * n });
    return { text: `${n}³`, answer: n * n * n, steps };
  },
};
