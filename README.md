# CAT Drills

A small mental maths game for your phone. There are 15 games:

- Add two numbers
- Add a long list of 2-digit numbers
- Add big numbers in parts: thousands, then hundreds, then the last two digits
- Subtract by counting up from the smaller number
- Multiply by splitting: 34 × 12 is 34 × 10 plus 34 × 2
- Multiply close to 100: 97 × 96 is 97 − 4, then 3 × 4, so 9312
- Multiply using squares: 18 × 22 is 20 × 20 minus 2 × 2
- Fractions to percentages: 47/72 is about 65%, and 187/61 is about 3.1
- Which ratio is bigger: tap one
- Change in a ratio: type the % change, then tap Rise or Fall
- Fast squares: numbers near 50, near 100, ending in 5, and neighbours like 38² − 37²
- Cubes of two-digit numbers
- Square and cube roots, and sums like 1² + 2² + … + 9²
- Falling addition: type the answer before the sum lands. Missed sums pile up, and 3 right in a row clears one. The sums fall a little faster after every 5 right. You can change the number limits and the starting speed
- Falling multiplication: the same, with sums like 17 × 6. Pick Tap to choose from three answers, where a wrong tap is a miss at once, or Type to key in the answer

In every game except the falling ones, you answer 10 questions and see your score. If you miss one, the game asks it again in small steps. Skip goes straight to the next question and counts as a miss. Nothing is saved.

- `index.html`: the screens
- `style.css`: how it looks
- `skills/`: one file per game, loaded only when you pick it. `setup.js` has the list and explains how to add one
- `game.js`: runs a round
- `falling.js`: runs a falling game

To play it on your computer, open `index.html` in a browser.
