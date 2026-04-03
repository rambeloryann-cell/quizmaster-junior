window.QuizApp = window.QuizApp || {};

QuizApp.QuizEngine = {
  start: function () {
    var state = QuizApp.State;
    var data = QuizApp.Data[state.currentAge];
    if (!data || !data[state.currentDifficulty]) {
      console.error("Quiz data not found for:", state.currentAge, state.currentDifficulty);
      return;
    }
    state.setQuestions(data[state.currentDifficulty]);
    state.resetQuiz();
    var ageLabel = QuizApp.Config.AGE_LABELS[state.currentAge];
    var diffLabel = QuizApp.Config.DIFFICULTY_LABELS[state.currentDifficulty];
    QuizApp.Utils.getEl("quizBadge").textContent = ageLabel + " \u2022 " + diffLabel;
    QuizApp.Navigation.showPage("quizPage");
    this.loadQuestion();
  },

  loadQuestion: function () {
    var state = QuizApp.State;
    var config = QuizApp.Config;
    var utils = QuizApp.Utils;
    var q = state.getCurrentQuestion();

    utils.getEl("questionNumber").textContent = state.currentIndex + 1;
    utils.getEl("quizCounter").textContent = "Question " + (state.currentIndex + 1) + "/" + config.TOTAL_QUESTIONS;
    utils.getEl("progressBar").style.width = state.getProgressPercentage() + "%";
    utils.getEl("questionText").textContent = q.q;
    utils.getEl("liveScore").textContent = state.score;
    utils.getEl("liveTotal").textContent = state.currentIndex;
    utils.getEl("nextBtn").classList.remove("visible");

    var allChoices = QuizApp.Utils.shuffleArray([q.a].concat(q.c));
    var container = utils.getEl("choicesContainer");
    container.innerHTML = "";

    for (var i = 0; i < allChoices.length; i++) {
      var btn = this._createChoiceButton(allChoices[i], config.CHOICE_LETTERS[i], q.a);
      container.appendChild(btn);
    }

    var card = utils.getEl("questionCard");
    utils.replayAnimation(card, "fadeInUp 0.4s ease");
  },

  _createChoiceButton: function (choiceText, letter, correctAnswer) {
    var self = this;
    var btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = '<span class="choice-letter">' + letter + '</span><span>' + choiceText + '</span>';
    btn.addEventListener("click", function () {
      self._handleAnswer(btn, choiceText, correctAnswer);
    });
    return btn;
  },

  _handleAnswer: function (selectedBtn, selected, correct) {
    var state = QuizApp.State;
    var utils = QuizApp.Utils;
    var allBtns = document.querySelectorAll(".choice-btn");

    for (var i = 0; i < allBtns.length; i++) {
      allBtns[i].classList.add("disabled");
    }

    var isCorrect = selected === correct;
    if (isCorrect) {
      selectedBtn.classList.add("correct");
      state.incrementScore();
    } else {
      selectedBtn.classList.add("wrong");
      for (var j = 0; j < allBtns.length; j++) {
        var btnText = allBtns[j].querySelector("span:last-child").textContent;
        if (btnText === correct) allBtns[j].classList.add("correct");
      }
    }

    state.addAnswer({
      question: state.getCurrentQuestion().q,
      selected: selected,
      correct: correct,
      isCorrect: isCorrect
    });

    utils.getEl("liveScore").textContent = state.score;
    utils.getEl("liveTotal").textContent = state.currentIndex + 1;

    var nextBtn = utils.getEl("nextBtn");
    nextBtn.textContent = state.isLastQuestion() ? "Voir les résultats 🏆" : "Suivante →";
    nextBtn.classList.add("visible");
  },

  next: function () {
    QuizApp.State.nextIndex();
    if (QuizApp.State.isQuizFinished()) {
      QuizApp.Results.show();
    } else {
      this.loadQuestion();
    }
  },

  restart: function () {
    this.start();
  }
};