window.QuizApp = window.QuizApp || {};

QuizApp.Confetti = {
  launch: function () {
    var config = QuizApp.Config.CONFETTI;
    var container = document.createElement("div");
    container.className = "confetti-container";
    document.body.appendChild(container);

    for (var i = 0; i < config.count; i++) {
      var piece = this._createPiece(config.colors);
      container.appendChild(piece);
    }

    setTimeout(function () {
      if (container.parentNode) container.parentNode.removeChild(container);
    }, config.duration);
  },

  _createPiece: function (colors) {
    var piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = (Math.random() * 100) + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    var size = (Math.random() * 10 + 6) + "px";
    piece.style.width = size;
    piece.style.height = size;
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.animationDuration = (Math.random() * 2 + 2) + "s";
    piece.style.animationDelay = (Math.random() * 2) + "s";
    return piece;
  }
};