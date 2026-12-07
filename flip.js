// flip.js - FEATURE 1: show the card and flip it (front <-> back).
// By default French is on the front and English on the back (see options.js for EN -> FR).
(function () {
  var showingFront = true;
  var card = document.getElementById("card");
  var text = document.getElementById("card-text");
  var label = document.getElementById("card-label");
  var unitTag = document.getElementById("card-unit");
  var counter = document.getElementById("card-counter");

  function draw() {
    var c = App.current();
    if (c === null) {
      text.textContent = "No cards to show";
      label.textContent = "";
      unitTag.textContent = "";
      counter.textContent = "0 / 0";
      card.classList.remove("back");
      return;
    }
    var frontLang = App.direction === "fr-en" ? "fr" : "en";
    var backLang = frontLang === "fr" ? "en" : "fr";
    var side = showingFront ? frontLang : backLang;

    text.textContent = c[side];
    label.textContent = side === "fr" ? "Français" : "English";
    unitTag.textContent = c.unit;
    counter.textContent = (App.index + 1) + " / " + App.cards.length;
    card.classList.toggle("back", !showingFront);
  }

  function flip() {
    showingFront = !showingFront;
    draw();
  }

  // Click on the card turns it over.
  card.addEventListener("click", flip);

  // Space bar also turns it over (not while typing in a form, not on other tabs).
  function typing(e) {
    var tag = e.target.tagName;
    return tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";
  }
  document.addEventListener("keydown", function (e) {
    if (e.code !== "Space" || typing(e) || document.getElementById("view-cards").hidden) { return; }
    e.preventDefault();
    if (!e.repeat) { flip(); }
  });
  document.addEventListener("keyup", function (e) {
    if (e.code === "Space" && !typing(e)) { e.preventDefault(); }
  });

  // Whenever the card changes, start again on the front side.
  App.onChange(function () {
    showingFront = true;
    draw();
  });

  draw();
})();
