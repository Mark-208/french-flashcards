// quiz.js - EXTRA FEATURE 8: a 10-question multiple choice quiz (French -> English).
(function () {
  var box = document.getElementById("quiz-box");
  var QUESTION_COUNT = 10;

  var questions = [];
  var position = 0;
  var score = 0;
  var mistakes = [];
  var answered = false;

  // Small helper: make an element with a class and a text.
  function make(tag, className, text) {
    var element = document.createElement(tag);
    if (className) { element.className = className; }
    if (text !== undefined) { element.textContent = text; }
    return element;
  }

  // Return a shuffled copy of a list (Fisher-Yates).
  function shuffled(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  // One question = a word + 4 English answers (1 right, 3 wrong), in random order.
  function buildQuestion(word) {
    var wrongOnes = shuffled(App.all.filter(function (w) { return w.en !== word.en; })).slice(0, 3);
    var options = shuffled([word.en].concat(wrongOnes.map(function (w) { return w.en; })));
    return { word: word, options: options };
  }

  function start() {
    questions = shuffled(App.all).slice(0, QUESTION_COUNT).map(buildQuestion);
    position = 0;
    score = 0;
    mistakes = [];
    showQuestion();
  }

  function showStart() {
    box.innerHTML = "";
    box.appendChild(make("h2", "", "Quiz"));
    box.appendChild(make("p", "muted", QUESTION_COUNT + " random words. Choose the right English meaning."));
    var button = make("button", "btn primary", "Start quiz");
    button.addEventListener("click", start);
    box.appendChild(button);
  }

  function showQuestion() {
    answered = false;
    var q = questions[position];
    box.innerHTML = "";
    box.appendChild(make("p", "muted", "Question " + (position + 1) + " of " + questions.length));
    box.appendChild(make("h2", "quiz-word", q.word.fr));
    box.appendChild(make("p", "muted", "What does it mean?"));

    var next = make("button", "btn primary", position === questions.length - 1 ? "See results" : "Next question");
    next.hidden = true;
    next.addEventListener("click", function () {
      position++;
      if (position < questions.length) { showQuestion(); } else { showResults(); }
    });

    var optionButtons = [];
    q.options.forEach(function (option) {
      var button = make("button", "quiz-option", option);
      button.addEventListener("click", function () {
        if (answered) { return; }
        answered = true;
        if (option === q.word.en) {
          score++;
          button.classList.add("correct");
        } else {
          button.classList.add("wrong");
          mistakes.push(q.word);
          // show the right answer too
          optionButtons.forEach(function (b) {
            if (b.textContent === q.word.en) { b.classList.add("correct"); }
          });
        }
        next.hidden = false;
      });
      optionButtons.push(button);
      box.appendChild(button);
    });
    box.appendChild(next);
  }

  function showResults() {
    box.innerHTML = "";
    var percent = Math.round((score / questions.length) * 100);
    box.appendChild(make("h2", "", "Result: " + score + " / " + questions.length + " (" + percent + "%)"));

    if (mistakes.length === 0) {
      box.appendChild(make("p", "muted", "Perfect! No mistakes."));
    } else {
      box.appendChild(make("p", "muted", "Words to review:"));
      var list = make("ul", "mistakes");
      mistakes.forEach(function (w) {
        list.appendChild(make("li", "", w.fr + " = " + w.en));
      });
      box.appendChild(list);
    }

    var again = make("button", "btn primary", "Try again");
    again.addEventListener("click", start);
    box.appendChild(again);
  }

  showStart();
})();
