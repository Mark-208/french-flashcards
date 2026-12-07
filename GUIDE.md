# Final Project Guide - French Flashcards (step by step)

Deadlines: swap = Sun 6 Dec, fixes = Tue 8 Dec, demo = Wed 9 Dec.
We are already behind (features were due Fri 4 Dec). Do STEP 0 to 5 TODAY.

## The 4 features (one per person)
| Person | Feature | File | Branch name |
|---|---|---|---|
| A | Flip a card | flip.js | feature-flip |
| B | Shuffle | shuffle.js | feature-shuffle |
| C | Mark words as known | known.js | feature-known |
| D | Score | score.js | feature-score |

3 people? Merge shuffle and known into one person. 5 people? Person E adds
more words to data.js plus the docs (README, TESTING, AI_USAGE) as their feature.

## Extra files in the new design (split them between you)
tabs.js (Cards/Quiz/Words tabs), unit.js (unit filter), options.js (FR/EN direction,
unlearned only), audio.js (Listen + speed), quiz.js (10-question quiz), words.js
(word list, search, add word). Suggested: each person takes the 1 core feature
+ 1-2 extras, so every file has an owner who can explain it.

## STEP 0 - Agree on one thing (5 min)
Decide who is the "captain" (creates the repo). Everyone needs a GitHub account.

## STEP 1 - Captain creates the repo
1. Create the repository from the course starter template ("Use this template").
   Make it PUBLIC. Name it e.g. `french-flashcards`.
2. Settings > Collaborators > add every teammate.
3. Keep the starter's `.github/workflows` folder (the automatic check, Session 6).
4. Captain copies the files from this folder (index.html, style.css, data.js,
   app.js, and EMPTY or minimal flip.js/shuffle.js/known.js/score.js) into the
   repo and commits them ON A BRANCH `setup-base`, opens a pull request, a teammate
   reviews and merges it. (No direct pushes to main - even for setup!)
   Tip: the finished feature files are included here too. Each person should
   start from an empty file and add their own feature through their own branch,
   so the history shows who built what. Use the code here as the reference/AI
   answer you must understand.

## STEP 2 - Everyone: get the repo on your laptop
```
git clone https://github.com/<team>/french-flashcards.git
cd french-flashcards
git pull
```

## STEP 3 - Each person: build your feature on your own branch
```
git checkout -b feature-flip          # use YOUR branch name from the table
# edit ONLY your file (flip.js, ...)
# open index.html in the browser and test by hand
git add flip.js
git commit -m "Add flip feature"
git push -u origin feature-flip
```
Only touch your own JS file. That is why there will be no merge conflicts.
(index.html already has all <script> tags and buttons prepared by the base commit.)

## STEP 4 - Open a Pull Request (PR)
On GitHub: "Compare & pull request". In the description write, in YOUR OWN words:
- **What the code does** (3-5 sentences)
- **How I tested it** (list what you clicked)
- **AI used?** yes/no and for what

Template:
```
## What it does
...
## How I tested it
- Opened index.html on my laptop, clicked ...
- Checked ... still works after ...
## AI
I used Claude to ... I had to correct ...
```
Assign a teammate as reviewer. They read the code, run it, leave a comment,
and click "Approve" then "Merge". NEVER merge your own PR.
Make sure the GitHub Action check is green before merging.

## STEP 5 - Publish with GitHub Pages
Settings > Pages > Source: "Deploy from a branch" > branch `main`, folder `/ (root)` > Save.
After ~1 minute you get a link like https://<user>.github.io/french-flashcards/ .
Put this link at the TOP of README.md (via a small PR).
Test: the live link works AND double-clicking index.html on a laptop works.

## STEP 6 - Documents (do together, one small PR each)
Templates are in this folder: README.md, TESTING.md, AI_USAGE.md.
Fill them honestly. Rubric hint: they check that TESTING lists real bugs you found.

## STEP 7 - The swap (Sun 6 Dec)
You are told which team to test. Open their live link and follow their README
from zero. Write at least 3 issues in THEIR repository (Issues > New issue):
- Title: short and clear
- Steps to reproduce / what you expected / what happened
Good issues: a button that does nothing, a typo, README steps that don't work,
a bug on mobile width. Be kind and specific.

## STEP 8 - Fix issues you received (Mon-Tue)
For each issue: new branch `fix-...`, fix, PR that says "Fixes #3", review, merge.
Update TESTING.md (bugs found and fixed) and AI_USAGE.md.

## STEP 9 - Demo day (Wed 9 Dec, 7 minutes)
- 1 min: what the app is, show the live link
- each person ~1 min: show YOUR feature working
- 1 min: what the other team found in the swap, what you fixed
- Then each person explains their own code. Prepare answers below.
- EVERYONE must understand the WHOLE project (see "Questions you will get").

## Questions you will get (learn the answers!)
1. What is `App` in app.js? (one shared object holding cards, current index, and
   a list of listeners; `changed()` tells every feature to redraw.)
2. Why `<script>` order in index.html? (data.js first because app.js uses WORDS;
   app.js before features because they use App.)
3. How does flip work? (a variable `showingFrench`; click toggles it; draw()
   shows `fr` or `en` text.)
4. How does shuffle work? (Fisher-Yates: loop from the end, swap with a random earlier index.)
5. Why does it work by opening index.html? (no server needed: plain scripts, data in JS.)
6. Why is `(function () { ... })();` used? (keeps variables private to each file.)
7. Why branches and PRs? (review, no conflicts, history shows who built what.)
8. What does the GitHub Action check? (open `.github/workflows` and read it!)

## Don't forget
- No passwords/API keys, no logins, no external services. Public repo.
- AI is OK but declared in AI_USAGE.md. Code you can't explain = no marks.
- Read every line of your feature file and be able to explain it.
