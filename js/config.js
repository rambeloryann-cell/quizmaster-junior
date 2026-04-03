window.QuizApp = window.QuizApp || {};

QuizApp.Config = {
  TOTAL_QUESTIONS: 20,

  AGE_LABELS: {
    "7-9":   "🧒 7-9 ans",
    "10-12": "🧑 10-12 ans",
    "13-15": "🧑‍🎓 13-15 ans"
  },

  DIFFICULTY_LABELS: {
    easy:   "Facile",
    medium: "Moyen",
    hard:   "Difficile"
  },

  CHOICE_LETTERS: ["A", "B", "C", "D"],

  RESULT_THRESHOLDS: {
    excellent: { min: 90, icon: "🏆", message: "Excellent !", sub: "Tu es un vrai champion ! Continue comme ça !", barClass: "excellent" },
    good:      { min: 70, icon: "🌟", message: "Très bien !", sub: "Bravo, tu as de solides connaissances !", barClass: "good" },
    average:   { min: 50, icon: "💪", message: "Pas mal !", sub: "Continue à apprendre, tu progresses !", barClass: "average" },
    poor:      { min: 0,  icon: "📚", message: "Continue d'apprendre !", sub: "Ne te décourage pas, révise et réessaie !", barClass: "poor" }
  },

  CONFETTI: {
    count: 80,
    colors: ["#6C5CE7", "#00CEC9", "#FD79A8", "#FDCB6E", "#00B894", "#E17055", "#A29BFE", "#55EFC4"],
    duration: 5000
  },

  CONFETTI_MIN_SCORE: 80
};