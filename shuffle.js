// shuffle.js - FEATURE 2: shuffle the cards.
(function () {
  // Fisher-Yates shuffle: go from the end, swap each card with a random earlier one.
  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = list[i];
      list[i] = list[j];
      list[j] = temp;
    }
  }

  function shuffleAll() {
    shuffle(App.all);   // mix the full list
    App.refilter();     // rebuild the shown cards from it, go to card 1
  }

  document.getElementById("shuffle").addEventListener("click", shuffleAll);

  // Also shuffle once when the page opens, so the units are mixed up.
  shuffleAll();
})();
