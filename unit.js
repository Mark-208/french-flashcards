// unit.js - EXTRA FEATURE 5: choose one unit (topic) to practise.
(function () {
  var select = document.getElementById("unit-select");

  // The list of unit names, in the order of data.js (WORDS is never shuffled).
  var units = [];
  WORDS.forEach(function (w) {
    if (units.indexOf(w.unit) === -1) { units.push(w.unit); }
  });

  // One <option> for "all" and one per unit.
  var allOption = document.createElement("option");
  allOption.value = "all";
  select.appendChild(allOption);
  units.forEach(function (name) {
    var option = document.createElement("option");
    option.value = name;
    select.appendChild(option);
  });

  // Write the word counts in the option texts, e.g. "3 On mange (60 words)".
  function drawLabels() {
    var options = select.options;
    options[0].textContent = "All Units (" + App.all.length + " words)";
    for (var i = 1; i < options.length; i++) {
      var name = options[i].value;
      var count = App.all.filter(function (c) { return c.unit === name; }).length;
      options[i].textContent = name + " (" + count + " words)";
    }
  }

  select.addEventListener("change", function () {
    App.unit = select.value;
    App.refilter();
  });

  App.onChange(drawLabels);
  drawLabels();
})();
