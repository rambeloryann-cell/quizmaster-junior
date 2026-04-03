window.QuizApp = window.QuizApp || {};

QuizApp.Results = {
  show: function () {
    var state = QuizApp.State;
    var utils = QuizApp.Utils;
    var config = QuizApp.Config;

    utils.getEl("progressBar").style.width = "100%";
    QuizApp.Navigation.showPage("resultPage");

    var pct = state.getPercentage();
    utils.getEl("resultScore").textContent = state.score + "/" + config.TOTAL_QUESTIONS;

    var resultData = this._getResultData(pct);
    utils.getEl("resultIcon").textContent = resultData.icon;
    utils.getEl("resultMessage").textContent = resultData.message;
    utils.getEl("resultSubMessage").textContent = resultData.sub;

    var bar = utils.getEl("resultBar");
    bar.className = "result-bar " + resultData.barClass;
    setTimeout(function () { bar.style.width = pct + "%"; }, 100);

    this._buildReview();

    if (pct >= config.CONFETTI_MIN_SCORE) {
      QuizApp.Confetti.launch();
    }
  },

  _getResultData: function (pct) {
    var t = QuizApp.Config.RESULT_THRESHOLDS;
    if (pct >= 90) return t.excellent;
    if (pct >= 70) return t.good;
    if (pct >= 50) return t.average;
    return t.poor;
  },

  _buildReview: function () {
    var answers = QuizApp.State.answers;
    var list = QuizApp.Utils.getEl("reviewList");
    list.innerHTML = "";

    for (var i = 0; i < answers.length; i++) {
      var a = answers[i];
      var div = document.createElement("div");
      div.className = "review-item " + (a.isCorrect ? "review-correct" : "review-wrong");

      var answerHTML;
      if (a.isCorrect) {
        answerHTML = '<span class="correct-ans">✅ ' + a.correct + '</span>';
      } else {
        answerHTML = '<span class="wrong-ans">❌ Ta réponse : ' + a.selected + '</span> — <span class="correct-ans">✅ Bonne réponse : ' + a.correct + '</span>';
      }

      div.innerHTML = '<div class="review-question">' + (i + 1) + '. ' + a.question + '</div><div class="review-answer">' + answerHTML + '</div>';
      list.appendChild(div);
    }
  }
};