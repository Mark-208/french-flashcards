# French Flashcards for UFAR

**Live app:** https://Mark-208.github.io/french-flashcards/   <!-- replace this -->

## What it does
A one-page web app to practise French vocabulary for UFAR courses. Click a card to
flip it between French and English, go through the cards, shuffle them, mark words
you know and keep a score.

## Who built what
| Team member | Feature | File |
|---|---|---|
| NAME 1 | Flip a card | flip.js |
| NAME 2 | Shuffle | shuffle.js |
| NAME 3 | Mark words as known | known.js |
| NAME 4 | Score and streak | score.js |
| NAME 1 / 2 | Unit filter | unit.js |
| NAME 3 / 4 | Direction + unlearned only | options.js |
| NAME 1 / 2 | Listen and speed | audio.js |
| NAME 3 / 4 | Quiz tab | quiz.js |
| NAME 1 / 2 | Words tab and add word | words.js |

## How to run it on a laptop
1. Download or clone the repository.
2. Double-click `index.html` (or open it in Chrome/Firefox). Nothing to install.

## Files
- `index.html` - the page, connects all scripts
- `style.css` - looks
- `data.js` - the word list
- `app.js` - shared core (current card, next/previous)
- one JavaScript file per feature
