window.QuizApp = window.QuizApp || {};

QuizApp.Navigation = {
  showPage: function (pageId) {
    var pages = document.querySelectorAll(".page");
    for (var i = 0; i < pages.length; i++) {
      pages[i].classList.remove("active");
    }
    var targetPage = QuizApp.Utils.getEl(pageId);
    if (targetPage) targetPage.classList.add("active");
    var navBtn = QuizApp.Utils.getEl("navHomeBtn");
    navBtn.style.display = pageId === "homePage" ? "none" : "block";
    QuizApp.Utils.scrollToTop();
  },
  goHome: function () {
    QuizApp.State.reset();
    this.showPage("homePage");
  },
  goToDifficulty: function (age) {
    QuizApp.State.setAge(age);
    var label = QuizApp.Config.AGE_LABELS[age] || age;
    QuizApp.Utils.getEl("diffTitle").textContent = label + " — Choisis la difficulté";
    this.showPage("difficultyPage");
  },
  goToQuiz: function (difficulty) {
    QuizApp.State.setDifficulty(difficulty);
    QuizApp.QuizEngine.start();
  },
  confirmQuit: function () {
    if (confirm("Es-tu sûr de vouloir quitter le quiz ? Ta progression sera perdue.")) {
      this.goHome();
    }
  }
};