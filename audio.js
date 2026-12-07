// audio.js - EXTRA FEATURE 7: listen to the French word and choose the speed.
// Uses the speech voice that is already built into the browser (no external service).
(function () {
  var listenButton = document.getElementById("listen");
  var speedButton = document.getElementById("speed");
  var supported = "speechSynthesis" in window;

  var speeds = [1, 0.75, 0.5];
  var speedIndex = 0;

  if (!supported) {
    // No voice in this browser: hide the audio buttons instead of showing broken ones.
    listenButton.hidden = true;
    speedButton.hidden = true;
    return;
  }

  function speak() {
    var c = App.current();
    if (c === null) { return; }
    window.speechSynthesis.cancel();
    var speech = new SpeechSynthesisUtterance(c.fr); // always the French word
    speech.lang = "fr-FR";
    speech.rate = speeds[speedIndex];
    window.speechSynthesis.speak(speech);
  }

  // The Listen button is inside the card, so stop the click from flipping the card.
  listenButton.addEventListener("click", function (e) {
    e.stopPropagation();
    speak();
  });

  speedButton.addEventListener("click", function () {
    speedIndex = (speedIndex + 1) % speeds.length;
    speedButton.textContent = "⏱ " + speeds[speedIndex].toFixed(speeds[speedIndex] === 1 ? 1 : 2) + "×";
  });

  // Key A plays the word.
  document.addEventListener("keydown", function (e) {
    var tag = e.target.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") { return; }
    if (document.getElementById("view-cards").hidden) { return; }
    if (e.key === "a" || e.key === "A") { speak(); }
  });
})();
