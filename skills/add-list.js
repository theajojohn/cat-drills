SKILLS["add-list"] = {
  make(index) {
    // The first seven sums have three numbers, the last three have four.
    const numbers = Array.from({ length: index < 7 ? 3 : 4 }, () => randomBetween(11, 99));
    // One addition at a time, keeping a running total.
    let answer = numbers[0];
    const steps = numbers.slice(1).map((n) => {
      const text = `${answer} + ${n}`;
      answer += n;
      return { text, answer };
    });
    return {
      text: numbers.join("\n+ "),
      answer,
      steps,
    };
  },
};
