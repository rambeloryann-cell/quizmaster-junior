window.QuizApp = window.QuizApp || {};

QuizApp.Utils = {
  shuffleArray: function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = a[i];
      a[i] = a[j];
      a[j] = temp;
    }
    return a;
  },
  getEl: function (id) { return document.getElementById(id); },
  scrollToTop: function () { window.scrollTo({ top: 0, behavior: "smooth" }); },
  createElement: function (tag, className, innerHTML) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
  },
  replayAnimation: function (element, animationCSS) {
    element.style.animation = "none";
    element.offsetHeight;
    element.style.animation = animationCSS;
  }
};