# First Air: USP <797> & <800> learning guide

An interactive study site for students, technicians and pharmacists.
**It is a study aid only.** Official USP chapters, state board rules and facility SOPs take precedence.

## See the site on your own computer (Mac or Windows)

1. Install Node.js (the "LTS" version) from https://nodejs.org. This is the program that runs the site's tools.
2. Download this project from GitHub: green **Code** button, then **Download ZIP**, then unzip it.
3. Open a terminal. On a Mac, open **Terminal**. On Windows, open **PowerShell**.
4. Type `cd` and a space, drag the unzipped folder into the window, and press Enter.
5. Type `npm install` and press Enter. You only need to do this once.
6. Type `npm run dev` and press Enter, then open the `http://localhost:...` address it prints.
7. Press Ctrl+C in the terminal to stop.

## Where things are

| To change | Open |
|---|---|
| Lesson text, steps, mistakes, rules, quizzes | `src/learn/content.js` |
| Diagrams | `src/learn/visuals/` |
| `src/learn/art/` | The cut-paper pictures (`Picture.jsx`), step-by-step animations (`Scene.jsx`), home page drawing (`HomeScene.jsx`) and their colors (`art.css`) |
| Disclaimer wording | `src/learn/Disclaimer.jsx` |
| Colors and spacing of the lessons | `src/learn/learn.css` |
| Older reference section | `src/data/` and `src/views/` |

In `content.js`, `{v}` prints "[Verify in current USP chapter & state board rules]".
Use it in place of any CFU level, BUD limit, pressure, temperature or interval that has not been checked against the official text.
