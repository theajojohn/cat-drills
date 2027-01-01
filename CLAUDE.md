# Code index

Read this first, then open only the file and function you need.

| To change | Go to |
|---|---|
| One game's sums, difficulty or small steps | `skills/<id>.js`, `make()` |
| Game names, examples, headings, order on the first screen | `skills/setup.js`, `SKILL_LIST` |
| How a game file is loaded | `skills/setup.js`, `loadSkill()` |
| Sums per round, pause after an answer, longest answer | `game.js`, constants at the top |
| Tapping a game, "Loading" and "Could not load" text | `game.js`, `openGame()` |
| Going back to the game list | `game.js`, `chooseGame()` |
| Showing the next sum | `game.js`, `showNextSum()` |
| Small steps after a miss | `game.js`, `startSteps()` and `showStep()` |
| How a sum or step looks on screen | `game.js`, `showQuestion()` |
| Hint line, "%" after an answer, "." key, tap answers, Rise and Fall | options listed at the top of `skills/setup.js` |
| Two answers to tap | `game.js`, `showChoices()` and `pressChoice()` |
| Rise and Fall keys | `game.js`, `pressTurn()` |
| Answer with its unit | `game.js`, `withUnit()` |
| Progress dots | `game.js`, `showDots()` |
| Marking an answer | `game.js`, `checkAnswer()` |
| Next step or sum | `game.js`, `goOn()` |
| Skip button | `game.js`, `skipSum()` |
| Final score | `game.js`, `finishSum()` |
| Keypad and computer keyboard | `game.js`, `pressKey()` and the listeners at the end |
| Falling games: Slow, Medium and Fast, speeding up, height of the pile, rights in a row to clear | `falling.js`, constants at the top |
| Falling games: screen before the game (number limits, Tap or Type, speed) | `falling.js`, `openFalling()`, `makeLimitRow()` and `showPicks()` |
| Falling games: falling, landing, bursting, clearing | `falling.js`, `fallSeconds()`, `moveBlock()`, `landBlock()`, `burstBlock()`, `clearLowest()` |
| Falling games: three answers to tap | `falling.js`, `showFallingChoices()` and `tapFallingChoice()` |
| Falling games: the two wrong answers | `skills/falling-add.js` or `skills/falling-multiply.js`, `wrongAnswers()` |
| Falling games: checking what is typed | `falling.js`, `pressFallingKey()` |
| Falling games: score and missed sums at the end | `falling.js`, `endFalling()` |
| Choosing between a round and a falling game | `game.js`, `playSkill()` and `playAgain()` |
| Screens, buttons, "Leave this round?" box | `index.html` |
| Colours (light and dark) | `style.css`, `:root` at the top |
| Sizes and layout | `style.css` |

## Add a game

1. Add a line to `SKILL_LIST` in `skills/setup.js`, under the heading that fits.
2. Make `skills/<id>.js`. Copy the closest existing game. For a falling game, copy `skills/falling-add.js`; `falling.js` does the rest.

## Rules

- A game file only makes questions. Buttons, scores and screens stay in the shared files.
- After changing any `.js` or `.css`, raise every `?v=` number in `index.html`.
- Test only what changed, once, at one phone size. After changing a shared file, test one or two games. Full test only when Ajo asks.
- This repository is public: no private links and no questions copied from books.
- When a function or file is added, moved or renamed, update this index.
