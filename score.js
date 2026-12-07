// score.js - FEATURE 4: score and streak. "Got it" = right, "Missed" = wrong.
(function () {
  var right = 0;
  var wrong = 0;
  var streak = 0; // right answers in a row
  var scoreBox = document.getElementById("score");
  var streakBox = document.getElementById("streak");

  function draw() {
    var total = right + wrong;
    var percent = total === 0 ? 0 : Math.round((right / total) * 100);
    scoreBox.textContent = "🎯 Score: " + right + " / " + total + " (" + percent + "%)";
    streakBox.textContent = "🔥 Streak: " + streak;
  }

  document.getElementById("right").addEventListener("click", function () {
    if (App.current() === null) { return; }
    right++;
    streak++;
    draw();
    App.go(1); // move on to the next card
  });

  document.getElementById("wrong").addEventListener("click", function () {
    if (App.current() === null) { return; }
    wrong++;
    streak = 0; // a mistake breaks the streak
    draw();
    App.go(1);
  });

  document.getElementById("reset-score").addEventListener("click", function () {
    right = 0;
    wrong = 0;
    streak = 0;
    draw();
  });

  draw();
})();
