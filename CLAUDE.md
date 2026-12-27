# Code index

Read this first, then open only the file and function you need.

| To change | Go to |
|---|---|
| One game's sums, difficulty or small steps | `skills/<id>.js`, `make()` |
| Game names, examples, order on the first screen | `skills/setup.js`, `SKILL_LIST` |
| How a game file is loaded | `skills/setup.js`, `loadSkill()` |
| Sums per round, pause after an answer, longest answer | `game.js`, constants at the top |
| Tapping a game, "Loading" and "Could not load" text | `game.js`, `openGame()` |
| Going back to the game list | `game.js`, `chooseGame()` |
| Showing the next sum | `game.js`, `showNextSum()` |
| Small steps after a miss | `game.js`, `startSteps()` and `showStep()` |
| How a sum or step looks on screen | `game.js`, `showQuestion()` |
| Progress dots | `game.js`, `showDots()` |
| Marking an answer | `game.js`, `checkAnswer()` |
| Next step or sum | `game.js`, `goOn()` |
| Skip button, final score | `game.js`, `finishSum()` |
| Keypad and computer keyboard | `game.js`, `pressKey()` and the listeners at the end |
| Screens, buttons, "Leave this round?" box | `index.html` |
| Colours (light and dark) | `style.css`, `:root` at the top |
| Sizes and layout | `style.css` |

## Add a game

1. Add a line to `SKILL_LIST` in `skills/setup.js`.
2. Make `skills/<id>.js`. Copy the closest existing game.

## Rules

- A game file only makes questions. Buttons, scores and screens stay in the shared files.
- After changing any `.js` or `.css`, raise every `?v=` number in `index.html`.
- Test only the game you changed. After changing a shared file, test them all.
- This repository is public: no private links and no questions copied from books.
- When a function or file is added, moved or renamed, update this index.
