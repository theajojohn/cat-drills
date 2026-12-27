SKILLS["ratio-change"] = {
  make(index) {
    // Changes of 10% and 20% first, then up to 30%, then 25% and 40% too.
    const sizes = index < 4 ? [10, 20] : index < 7 ? [10, 20, 30] : [20, 25, 30, 40];
    const pick = (list) => list[randomBetween(0, list.length - 1)];
    const signed = () => pick(sizes) * pick([1, -1]);
    let top, bottom, oldTop, newTop, oldBottom, newBottom, middle, end;
    do {
      top = signed();
      bottom = signed(); // read backwards, from the new bottom to the old one
      oldTop = 10 * randomBetween(1, index < 7 ? 5 : 8);
      newBottom = 10 * randomBetween(2, index < 7 ? 6 : 9);
      newTop = (oldTop * (100 + top)) / 100;
      oldBottom = (newBottom * (100 + bottom)) / 100;
      middle = 100 + top;
      end = (middle * (100 + bottom)) / 100;
    } while (end === 100 || ![newTop, oldBottom, end].every(Number.isInteger) ||
      oldTop >= oldBottom || newTop >= newBottom);
    const change = (text, hint, percent) => ({
      text,
      hint,
      unit: "%",
      answer: Math.abs(percent),
      turn: percent > 0 ? "Rise" : "Fall",
    });
    const apply = (from, percent, answer) => ({
      text: `${from} ${percent > 0 ? "+" : "−"} ${Math.abs(percent)}%`,
      hint: percent > 0 ? `Raise ${from} by ${percent}%` : `Cut ${from} by ${-percent}%`,
      answer,
    });
    return {
      ...change(`${oldTop}/${oldBottom} to ${newTop}/${newBottom}`, "% change, then Rise or Fall", end - 100),
      steps: [
        change(`${oldTop} to ${newTop}`, "Top: % change", top),
        apply(100, top, middle),
        change(`${newBottom} to ${oldBottom}`, "Bottom, read backwards: % change", bottom),
        apply(middle, bottom, end),
        change(`100 to ${end}`, "% change", end - 100),
      ],
    };
  },
};
