SKILLS["squares"] = {
  make(index) {
    // Two numbers the same distance from a round number, like 18 and 22 from 20.
    // The first seven sums use 20 to 50 in the middle, the last three 60 to 90.
    const easy = index < 7;
    const middle = 10 * (easy ? randomBetween(2, 5) : randomBetween(6, 9));
    const distance = easy ? randomBetween(2, 5) : randomBetween(3, 7);
    const big = middle * middle;
    const small = distance * distance;
    return {
      text: `${middle - distance} × ${middle + distance}`,
      answer: big - small,
      steps: [
        { text: `${middle} × ${middle}`, answer: big },
        { text: `${distance} × ${distance}`, answer: small },
        { text: `${big} − ${small}`, answer: big - small },
      ],
    };
  },
};
