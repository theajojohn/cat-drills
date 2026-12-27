SKILLS["fast-squares"] = {
  make(index) {
    // Four kinds, small ones first. The last two have the biggest gaps.
    const kinds = ["five", "neighbours", "near50", "near100", "five", "neighbours", "near50", "near100", "near50", "near100"];
    return this[kinds[index]](index);
  },

  // 75²: 7 × 8 = 56, then write 25.
  five(index) {
    const tens = index < 4 ? randomBetween(2, 5) : randomBetween(6, 9);
    const front = tens * (tens + 1);
    const n = 10 * tens + 5;
    return {
      text: `${n}²`,
      answer: n * n,
      steps: [
        { text: `${tens} × ${tens + 1}`, hint: `${tens} × one more than ${tens}`, answer: front },
        { text: `${front}, then 25`, hint: "Write them side by side", answer: n * n },
      ],
    };
  },

  // 38² − 37² is 38 + 37.
  neighbours(index) {
    const n = index < 4 ? randomBetween(11, 40) : randomBetween(41, 98);
    return {
      text: `${n + 1}² − ${n}²`,
      answer: 2 * n + 1,
      steps: [{ text: `${n + 1} + ${n}`, hint: "Neighbours: just add the two numbers", answer: 2 * n + 1 }],
    };
  },

  // The gap from 50 or 100, never a number ending in 0 or 5.
  gap(index) {
    let gap;
    do gap = index < 8 ? randomBetween(1, 9) : randomBetween(11, 19);
    while (gap % 5 === 0);
    return gap;
  },

  // 63²: the gap from 50 is 13. 25 + 13 = 38 hundreds, plus 13².
  near50(index) {
    const gap = this.gap(index);
    const above = Math.random() < 0.5 || gap > 9;
    const n = above ? 50 + gap : 50 - gap;
    const front = above ? 25 + gap : 25 - gap;
    return this.fromGap(n, gap, front, above ? `${n} − 50` : `50 − ${n}`, `25 ${above ? "+" : "−"} ${gap}`);
  },

  // 88²: the gap from 100 is 12. 88 − 12 = 76 hundreds, plus 12².
  near100(index) {
    const gap = this.gap(index);
    const n = 100 - gap;
    return this.fromGap(n, gap, n - gap, `100 − ${n}`, `${n} − ${gap}`);
  },

  fromGap(n, gap, front, gapText, frontText) {
    return {
      text: `${n}²`,
      answer: n * n,
      steps: [
        { text: gapText, hint: "Find the gap", answer: gap },
        { text: `${gap}²`, hint: "Square the gap", answer: gap * gap },
        { text: frontText, hint: "How many hundreds?", answer: front },
        { text: `${front * 100} + ${gap * gap}`, answer: n * n },
      ],
    };
  },
};
