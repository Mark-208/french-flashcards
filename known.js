// known.js - FEATURE 3: mark words as known, with a counter and a progress bar.
(function () {
  var button = document.getElementById("known");
  var counter = document.getElementById("known-count");
  var card = document.getElementById("card");
  var fill = document.getElementById("progress-fill");
  var percentText = document.getElementById("progress-text");

  function draw() {
    var total = App.all.length;
    var knownCount = App.all.filter(function (x) { return x.known; }).length;
    var percent = total === 0 ? 0 : Math.round((knownCount / total) * 100);

    counter.textContent = "✓ " + knownCount + " / " + total + " known";
    fill.style.width = percent + "%";
    percentText.textContent = percent + "%";

    var c = App.current();
    card.classList.toggle("known", c !== null && c.known);
    button.textContent = (c !== null && c.known) ? "Unmark Known" : "Mark Known";
  }

  function toggleKnown() {
    var c = App.current();
    if (c === null) { return; }
    c.known = !c.known;
    draw();
  }

  button.addEventListener("click", toggleKnown);

  // Key K does the same as the button.
  document.addEventListener("keydown", function (e) {
    var tag = e.target.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") { return; }
    if (document.getElementById("view-cards").hidden) { return; }
    if (e.key === "k" || e.key === "K") { toggleKnown(); }
  });

  App.onChange(draw);
  draw();
})();
