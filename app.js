// app.js - the shared core. Written ONCE, before the feature branches.
// Features never edit this file; they only USE the App object below.
//
//   App.all      = every word (the full list, can be shuffled)
//   App.cards    = the words currently shown (after the unit / "unlearned only" filters)
//   App.index    = position of the current card inside App.cards
const App = {
  all: WORDS.map(function (w) {
    return { fr: w.fr, en: w.en, unit: w.unit, known: false };
  }),
  cards: [],
  index: 0,
  unit: "all",            // "all" or one unit name
  unlearnedOnly: false,   // show only words that are not marked as known
  direction: "fr-en",     // "fr-en" or "en-fr" (which side is shown first)
  listeners: [],

  // The card on screen, or null if the filters leave no cards.
  current: function () { return this.cards[this.index] || null; },

  // A feature calls onChange(fn) to be told whenever the card changes.
  onChange: function (fn) { this.listeners.push(fn); },

  // Anyone calls changed() after modifying something, so everyone redraws.
  changed: function () {
    this.listeners.forEach(function (fn) { fn(); });
  },

  // Rebuild App.cards from App.all using the current filters, go to card 1.
  refilter: function () {
    var self = this;
    this.cards = this.all.filter(function (c) {
      var unitOk = self.unit === "all" || c.unit === self.unit;
      var learnOk = !self.unlearnedOnly || !c.known;
      return unitOk && learnOk;
    });
    this.index = 0;
    this.changed();
  },

  // Move to the next (+1) or previous (-1) card.
  go: function (step) {
    if (this.cards.length === 0) { return; }
    this.index = (this.index + step + this.cards.length) % this.cards.length;
    this.changed();
  }
};

App.refilter();

document.getElementById("prev").addEventListener("click", function () { App.go(-1); });
document.getElementById("next").addEventListener("click", function () { App.go(1); });

// Keyboard: left / right arrows move between cards (only on the Cards tab).
document.addEventListener("keydown", function (e) {
  var tag = e.target.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") { return; }
  if (document.getElementById("view-cards").hidden) { return; }
  if (e.key === "ArrowRight") { App.go(1); }
  if (e.key === "ArrowLeft") { App.go(-1); }
});
