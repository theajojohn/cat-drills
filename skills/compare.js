SKILLS["compare"] = {
  make(index) {
    // Easy to hard: just look, cross multiply, use a round percentage, compare growth.
    const kinds = ["look", "look", "cross", "look", "cross", "range", "cross", "range", "growth", "growth"];
    return this[kinds[index]]();
  },

  question(first, second, steps) {
    const name = ([top, bottom]) => `${top}/${bottom}`;
    const bigger = first[0] * second[1] > second[0] * first[1] ? first : second;
    const question = {
      text: `${name(first)} or ${name(second)}`,
      hint: "Which is bigger?",
      choices: [name(first), name(second)],
      answer: name(bigger),
    };
    const last = steps.pop();
    return { ...question, steps: [...steps, { ...question, hint: last }] };
  },

  // One ratio has the bigger top and the smaller bottom, so it wins.
  look() {
    const a = randomBetween(11, 17);
    const c = a + randomBetween(1, 3);
    const d = c + randomBetween(2, 6);
    const b = d + randomBetween(1, 4);
    const [first, second] = Math.random() < 0.5 ? [[a, b], [c, d]] : [[c, d], [a, b]];
    return this.question(first, second, [
      { text: `${first[0]} or ${second[0]}`, hint: "Which top is bigger?", choices: [`${first[0]}`, `${second[0]}`], answer: `${c}` },
      { text: `${first[1]} or ${second[1]}`, hint: "Which bottom is smaller?", choices: [`${first[1]}`, `${second[1]}`], answer: `${d}` },
      "Bigger top and smaller bottom wins",
    ]);
  },

  // Small numbers: multiply each top by the other bottom.
  cross() {
    let a, b, c, d;
    do {
      a = randomBetween(4, 12);
      b = a + randomBetween(2, 8);
      c = a + randomBetween(1, 5);
      d = b + randomBetween(1, 6);
    } while (c >= d || Math.abs(a * d - b * c) < 4);
    return this.question([a, b], [c, d], [
      { text: `${a} × ${d}`, hint: "First top × second bottom", answer: a * d },
      { text: `${c} × ${b}`, hint: "Second top × first bottom", answer: c * b },
      `${a} gave ${a * d}, ${c} gave ${c * b}`,
    ]);
  },

  // One ratio is above a round percentage and the other is below it.
  range() {
    const percent = 10 * randomBetween(5, 8);
    const pick = (min, max, sign) => {
      const bottom = randomBetween(min, max);
      const away = (sign * randomBetween(2, 6)) / 100;
      return [Math.round(bottom * (percent / 100 + away)), bottom];
    };
    let first, second;
    do {
      const sign = Math.random() < 0.5 ? 1 : -1;
      first = pick(61, 99, sign);
      second = pick(101, 139, -sign);
    } while (first[0] >= second[0] || first[1] % 10 === 0 || second[1] % 10 === 0);
    const steps = [first, second].flatMap(([top, bottom]) => {
      const mark = (percent * bottom) / 100;
      return [
        { text: `${percent}% of ${bottom}`, answer: mark, point: true },
        {
          text: `${top}/${bottom}`,
          hint: `${percent}% of ${bottom} is ${mark}`,
          choices: [`Above ${percent}%`, `Below ${percent}%`],
          answer: `${top > mark ? "Above" : "Below"} ${percent}%`,
        },
      ];
    });
    return this.question(first, second, [...steps, `One is above ${percent}%, one is below`]);
  },

  // Close ratios: see whether the top or the bottom grows faster.
  growth() {
    let a, b, c, d, top, bottom;
    do {
      a = randomBetween(111, 189);
      b = a + randomBetween(21, 69);
      c = a + randomBetween(4, 18);
      d = b + randomBetween(4, 24);
      top = (100 * (c - a)) / a;
      bottom = (100 * (d - b)) / b;
    } while (!clearlyRounds(top) || !clearlyRounds(bottom) || c >= d ||
      Math.abs(Math.round(top) - Math.round(bottom)) !== 2 || a % 10 === 0 || b % 10 === 0);
    [top, bottom] = [Math.round(top), Math.round(bottom)];
    return this.question([a, b], [c, d], [
      { text: `${c} − ${a}`, hint: "How much does the top grow?", answer: c - a },
      { text: `${d} − ${b}`, hint: "How much does the bottom grow?", answer: d - b },
      { text: `${c - a}/${a}`, hint: "Top's growth, nearest whole %", unit: "%", answer: top },
      { text: `${d - b}/${b}`, hint: "Bottom's growth, nearest whole %", unit: "%", answer: bottom },
      `Top grows ${top}%, bottom ${bottom}%. ${top > bottom ? "Faster top: it gets bigger" : "Faster bottom: it gets smaller"}`,
    ]);
  },
};
