SKILLS["multiply"] = {
  make(index) {
    // The first seven sums multiply by 12 to 17, the last three by 22 to 37.
    // The two parts always cross a hundred when they are added.
    const easy = index < 7;
    let a, tens, units;
    do {
      a = easy ? randomBetween(21, 79) : randomBetween(12, 49);
      tens = easy ? 10 : 10 * randomBetween(2, 3);
      units = randomBetween(2, 7);
    } while (a % 10 === 0 || (a * units) % 10 === 0 || ((a * tens) % 100) + a * units < 100);
    const big = a * tens;
    const small = a * units;
    // Add the tens of the small part first, then its units.
    const last = small % 10;
    const almost = big + small - last;
    return {
      text: `${a} × ${tens + units}`,
      answer: big + small,
      steps: [
        { text: `${a} × ${tens}`, answer: big },
        { text: `${a} × ${units}`, answer: small },
        { text: `${big} + ${small - last}`, answer: almost },
        { text: `${almost} + ${last}`, answer: big + small },
      ],
    };
  },
};
