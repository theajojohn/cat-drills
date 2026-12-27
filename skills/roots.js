SKILLS["roots"] = {
  make(index) {
    const pick = (list) => list[randomBetween(0, list.length - 1)];
    // Each root is a list of its prime factors, biggest last. Small roots first.
    const squares = [
      [[2, 2, 3], [2, 7], [3, 5], [2, 3, 3]],
      [[3, 7], [2, 11], [2, 2, 2, 3], [2, 2, 7]],
      [[3, 11], [5, 7], [2, 3, 7], [2, 2, 11], [3, 3, 5]],
      [[2, 3, 3, 3], [2, 2, 2, 7], [3, 3, 7], [2, 3, 11], [2, 2, 3, 7]],
    ];
    const cubes = [
      [[2, 2, 3], [2, 7], [3, 5]],
      [[2, 3, 3], [3, 7], [2, 11]],
      [[2, 2, 2, 3], [2, 2, 7], [2, 3, 5]],
    ];
    switch (index) {
      case 0: return this.root(pick(squares[0]), 2);
      case 1: return this.root(pick(squares[1]), 2);
      case 2: return this.sum(randomBetween(4, 6));
      case 3: return this.root(pick(squares[2]), 2);
      case 4: return this.root(pick(cubes[0]), 3);
      case 5: return this.sum(randomBetween(7, 10));
      case 6: return this.root(pick(squares[2]), 2);
      case 7: return this.root(pick(cubes[1]), 3);
      case 8: return this.root(pick(squares[3]), 2);
      default: return this.root(pick(cubes[2]), 3);
    }
  },

  // Divide by one squared (or cubed) prime at a time, then multiply the primes.
  root(primes, power) {
    const sign = power === 2 ? "√" : "∛";
    const answer = primes.reduce((product, p) => product * p, 1);
    let left = answer ** power;
    const steps = primes.slice(0, -1).map((p) => {
      const step = {
        text: `${left} ÷ ${p ** power}`,
        hint: `Take out ${Array(power).fill(p).join(" × ")}`,
        answer: left / p ** power,
      };
      left = step.answer;
      return step;
    });
    steps.push({ text: `${sign}${left}`, answer: primes.at(-1) });
    steps.push({ text: primes.join(" × "), hint: `One from each ${power === 2 ? "pair" : "three"}`, answer });
    return { text: `${sign}${answer ** power}`, answer, steps };
  },

  // 1² + 2² + … + n² is n × (n + 1) × (2n + 1) ÷ 6.
  sum(n) {
    const product = n * (n + 1);
    const all = product * (2 * n + 1);
    return {
      text: `1² + 2² + … + ${n}²`,
      hint: `All the squares from 1 to ${n}`,
      answer: all / 6,
      steps: [
        { text: `${n} × ${n + 1}`, hint: "Last number × the next one", answer: product },
        { text: `${n} + ${n + 1}`, hint: "Now add the same two", answer: 2 * n + 1 },
        { text: `${product} × ${2 * n + 1}`, hint: "Multiply the two answers", answer: all },
        { text: `${all} ÷ 6`, hint: "Always divide by 6", answer: all / 6 },
      ],
    };
  },
};
