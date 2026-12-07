// words.js - EXTRA FEATURE 9: the Words tab (search the list) and "Add word".
(function () {
  var view = document.getElementById("view-words");
  var search = document.getElementById("word-search");
  var table = document.getElementById("word-table");
  var countText = document.getElementById("word-count");
  var form = document.getElementById("add-form");
  var frInput = document.getElementById("add-fr");
  var enInput = document.getElementById("add-en");
  var unitSelect = document.getElementById("add-unit");
  var message = document.getElementById("add-message");

  // Unit names for the "unit" dropdown of the form.
  var units = [];
  WORDS.forEach(function (w) {
    if (units.indexOf(w.unit) === -1) { units.push(w.unit); }
  });
  units.forEach(function (name) {
    var option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    unitSelect.appendChild(option);
  });

  // Draw the table of all words that match the search text.
  function draw() {
    if (view.hidden) { return; } // do not work when the tab is not visible
    var query = search.value.trim().toLowerCase();
    var found = App.all.filter(function (w) {
      return w.fr.toLowerCase().indexOf(query) !== -1 || w.en.toLowerCase().indexOf(query) !== -1;
    });

    table.innerHTML = "";
    found.forEach(function (w) {
      var row = document.createElement("tr");
      [w.fr, w.en, w.unit, w.known ? "✓" : ""].forEach(function (text) {
        var cell = document.createElement("td");
        cell.textContent = text;
        row.appendChild(cell);
      });
      table.appendChild(row);
    });
    countText.textContent = found.length + " of " + App.all.length + " words";
  }

  search.addEventListener("input", draw);
  App.onChange(draw);
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", draw);
  });

  // Adding a word.
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fr = frInput.value.trim();
    var en = enInput.value.trim();
    if (fr === "" || en === "") {
      message.textContent = "Please write both the French and the English word.";
      return;
    }
    var exists = App.all.some(function (w) { return w.fr.toLowerCase() === fr.toLowerCase(); });
    if (exists) {
      message.textContent = "This French word is already in the list.";
      return;
    }
    App.all.push({ fr: fr, en: en, unit: unitSelect.value, known: false });
    App.refilter();
    message.textContent = "Added: " + fr + " = " + en;
    frInput.value = "";
    enInput.value = "";
    frInput.focus();
  });

  // The "+ Add word" button on the Cards tab opens this tab and focuses the form.
  document.getElementById("add-word").addEventListener("click", function () {
    document.querySelector('.tab[data-view="words"]').click();
    frInput.focus();
  });
})();
