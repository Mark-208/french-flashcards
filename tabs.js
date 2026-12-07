// tabs.js - switches between the Cards, Quiz and Words views.
(function () {
  var tabs = document.querySelectorAll(".tab");

  function show(name) {
    ["cards", "quiz", "words"].forEach(function (view) {
      document.getElementById("view-" + view).hidden = (view !== name);
    });
    tabs.forEach(function (tab) {
      tab.classList.toggle("active", tab.dataset.view === name);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () { show(tab.dataset.view); });
  });

  show("cards");
})();
