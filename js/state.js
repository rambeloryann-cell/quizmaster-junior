window.QuizApp = window.QuizApp || {};

QuizApp.State = {
  currentAge: null,
  currentDifficulty: null,
  currentQuestions: [],
  currentIndex: 0,
  score: 0,
  answers: [],

  reset: function () {
    this.currentAge = null;
    this.currentDifficulty = null;
    this.currentQuestions = [];
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
  },
  resetQuiz: function () {
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
  },
  setAge: function (age) { this.currentAge = age; },
  setDifficulty: function (difficulty) { this.currentDifficulty = difficulty; },
  setQuestions: function (questions) { this.currentQuestions = questions; },
  addAnswer: function (answerObj) { this.answers.push(answerObj); },
  incrementScore: function () { this.score++; },
  nextIndex: function () { this.currentIndex++; },
  getCurrentQuestion: function () { return this.currentQuestions[this.currentIndex]; },
  isLastQuestion: function () { return this.currentIndex >= QuizApp.Config.TOTAL_QUESTIONS - 1; },
  isQuizFinished: function () { return this.currentIndex >= QuizApp.Config.TOTAL_QUESTIONS; },
  getPercentage: function () { return Math.round((this.score / QuizApp.Config.TOTAL_QUESTIONS) * 100); },
  getProgressPercentage: function () { return ((this.currentIndex) / QuizApp.Config.TOTAL_QUESTIONS) * 100; }
};