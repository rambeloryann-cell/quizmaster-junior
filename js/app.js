window.QuizApp = window.QuizApp || {};

QuizApp.App = {
  init: function () {
    this._bindNavbarEvents();
    this._bindAgeCardEvents();
    this._bindDifficultyCardEvents();
    this._bindQuizEvents();
    this._bindResultEvents();
    console.log("🧠 QuizMaster Junior initialized successfully!");
    console.log("📊 Loaded " + this._countQuestions() + " questions across 9 quizzes.");
  },

  _bindNavbarEvents: function () {
    QuizApp.Utils.getEl("navbarBrand").addEventListener("click", function () {
      QuizApp.Navigation.goHome();
    });
    QuizApp.Utils.getEl("navHomeBtn").addEventListener("click", function () {
      QuizApp.Navigation.goHome();
    });
  },

  _bindAgeCardEvents: function () {
    var ageCards = document.querySelectorAll("#ageCardsGrid .card");
    for (var i = 0; i < ageCards.length; i++) {
      ageCards[i].addEventListener("click", function () {
        var age = this.getAttribute("data-age");
        QuizApp.Navigation.goToDifficulty(age);
      });
    }
  },

  _bindDifficultyCardEvents: function () {
    var diffCards = document.querySelectorAll("#diffCardsGrid .card");
    for (var i = 0; i < diffCards.length; i++) {
      diffCards[i].addEventListener("click", function () {
        var difficulty = this.getAttribute("data-difficulty");
        QuizApp.Navigation.goToQuiz(difficulty);
      });
    }
    QuizApp.Utils.getEl("diffBackBtn").addEventListener("click", function () {
      QuizApp.Navigation.goHome();
    });
  },

  _bindQuizEvents: function () {
    QuizApp.Utils.getEl("quizBackBtn").addEventListener("click", function () {
      QuizApp.Navigation.confirmQuit();
    });
    QuizApp.Utils.getEl("nextBtn").addEventListener("click", function () {
      QuizApp.QuizEngine.next();
    });
  },

  _bindResultEvents: function () {
    QuizApp.Utils.getEl("restartBtn").addEventListener("click", function () {
      QuizApp.QuizEngine.restart();
    });
    QuizApp.Utils.getEl("homeBtn").addEventListener("click", function () {
      QuizApp.Navigation.goHome();
    });
  },

  _countQuestions: function () {
    var total = 0;
    var data = QuizApp.Data;
    for (var age in data) {
      if (data.hasOwnProperty(age)) {
        for (var diff in data[age]) {
          if (data[age].hasOwnProperty(diff)) {
            total += data[age][diff].length;
          }
        }
      }
    }
    return total;
  }
};

document.addEventListener("DOMContentLoaded", function () {
  QuizApp.App.init();
});