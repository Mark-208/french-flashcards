// options.js - EXTRA FEATURE 6: study options.
//   * direction button: FR -> EN or EN -> FR (which language is on the front)
//   * "Unlearned only": hide the words already marked as known
(function () {
  var directionButton = document.getElementById("direction");
  var unlearnedButton = document.getElementById("unlearned");

  directionButton.addEventListener("click", function () {
    App.direction = App.direction === "fr-en" ? "en-fr" : "fr-en";
    directionButton.textContent = App.direction === "fr-en" ? "⇄ FR → EN" : "⇄ EN → FR";
    App.changed();
  });

  unlearnedButton.addEventListener("click", function () {
    App.unlearnedOnly = !App.unlearnedOnly;
    unlearnedButton.classList.toggle("on", App.unlearnedOnly);
    App.refilter();
  });
})();
