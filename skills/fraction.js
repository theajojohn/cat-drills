SKILLS["fraction"] = {
  make(index) {
    // Mostly percentages, with three decimals mixed in. The last two have bigger numbers.
    if ([3, 5, 7].includes(index)) return this.decimal(index);
    return this.percentage(index);
  },

  // 47/72 as a percentage: take out 50%, then tens, then see what is left.
  percentage(index) {
    let a, b;
    do {
      b = index < 3 ? 2 * randomBetween(11, 25) : index < 8 ? randomBetween(41, 98) : randomBetween(121, 249);
      a = randomBetween(Math.ceil(b * 0.2), Math.floor(b * 0.95));
    } while (b % 10 === 0 || !clearlyRounds((100 * a) / b) || !this.hasTensAndUnits(a, b));
    const answer = Math.round((100 * a) / b);
    const tens = Math.floor((10 * a) / b) * 10;
    // 70% is taken out as 50% and 20%.
    const parts = tens > 50 ? [50, tens - 50] : [tens];
    const left = 100 * a - tens * b; // in hundredths, so it is also the last sum's top
    return {
      text: `${a}/${b}`,
      hint: "Nearest whole %",
      unit: "%",
      answer,
      steps: [
        ...parts.map((p) => ({ text: `${p}% of ${b}`, answer: (p * b) / 100, point: true })),
        { text: [a, ...parts.map((p) => (p * b) / 100)].join(" − "), answer: left / 100, point: true },
        { text: `${left} ÷ ${b}`, hint: `${left / 100} is left. Nearest whole number`, answer: answer - tens },
        { text: `${tens}% + ${answer - tens}%`, unit: "%", answer },
      ],
    };
  },

  hasTensAndUnits(a, b) {
    const units = Math.round((100 * a) / b) - Math.floor((10 * a) / b) * 10;
    return units >= 1 && units <= 9;
  },

  // 187/61 as a decimal: find the percentage, then move the point two places.
  decimal(index) {
    let whole, b, left;
    do {
      whole = index < 7 ? randomBetween(1, 3) : randomBetween(2, 5);
      b = index < 7 ? randomBetween(21, 49) : randomBetween(51, 89);
      left = randomBetween(1, b - 1);
    } while (b % 10 === 0 || !clearlyRounds((10 * left) / b) || left < b * 0.07 || left > b * 0.93);
    const a = whole * b + left;
    const tenths = Math.round((10 * left) / b);
    const percent = whole * 100 + tenths * 10;
    return {
      text: `${a}/${b}`,
      hint: "As a decimal, 1 place after the point",
      answer: percent / 100,
      point: true,
      steps: [
        { text: `${a} ÷ ${b}`, hint: "Whole number only", answer: whole },
        { text: `${a} − ${whole * b}`, hint: `${whole} × ${b} = ${whole * b}`, answer: left },
        { text: `${left}/${b}`, hint: "Nearest ten: 10%, 20%, 30%…", unit: "%", answer: tenths * 10 },
        { text: `${whole * 100}% + ${tenths * 10}%`, unit: "%", answer: percent },
        { text: `${percent}%`, hint: "As a decimal: move the point 2 places left", answer: percent / 100, point: true },
      ],
    };
  },
};
