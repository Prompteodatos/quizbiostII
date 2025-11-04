export const translations = {
  es: {
    // HomeScreen
    homeTitle: "Preguntas para aprender",
    homeSubtitle: "Bioestadística",
    homeAiDesigner: "— Diseñado por IA —",
    homeDescription: "Cada pregunta te ayudará a afianzar conceptos clave de estadística aplicada a la salud.",
    homeSupervision: "Contenido supervisado por Alejandro Suwezda, médico pediatra y docente especializado en bioestadística y análisis de datos biomédicos.",
    homeError: "Error al generar el cuestionario. Por favor, inténtalo de nuevo.",
    homeStep1: "1. Elige la cantidad de preguntas:",
    homeStep2: "2. Selecciona un modo:",
    randomQuiz: "Cuestionario Aleatorio",
    topicQuiz: "Elegir por Tema",
    hashtagQuiz: "Buscar por Hashtag",
    selectTopicsTitle: "Selecciona uno o más temas:",
    startTopicQuiz: "Iniciar Cuestionario por Tema",
    searchByHashtagTitle: "Busca por etiqueta (ej: p-valor, ensayo clínico):",
    searchPlaceholder: "#regresionlogistica",
    searchAndStart: "Buscar e Iniciar",
    
    // Loading
    loadingMessage: "Generando tu cuestionario de {numQuestions} preguntas con IA...",

    // QuizScreen
    progress: "Progreso",
    correctExplanation: "✓ Por qué es correcta ({answer}):",
    incorrectExplanation: "✗ Por qué no lo son:",
    previous: "Anterior",
    next: "Siguiente",
    finish: "Finalizar",
    
    // ResultsScreen
    resultsTitle: "Resultados Finales",
    correctAnswers: "Aciertos",
    percentage: "Porcentaje",
    timeTaken: "Tiempo Utilizado",
    motivationLow: "Buen comienzo. Revisa los conceptos clave y vuelve a intentarlo.",
    motivationMid: "Vas muy bien. Pulamos detalles estadísticos finos.",
    motivationHigh: "¡Excelente manejo! Estás lista/o para problemas más complejos.",
    tryAgain: "Intentar Nuevamente",
    saveResults: "Guardar Resultados (.txt)",
  },
  en: {
    // HomeScreen
    homeTitle: "Questions to learn",
    homeSubtitle: "Biostatistics",
    homeAiDesigner: "— Designed by AI —",
    homeDescription: "Each question will help you solidify key concepts of statistics applied to health.",
    homeSupervision: "Content supervised by Alejandro Suwezda, pediatrician and teacher specialized in biostatistics and biomedical data analysis.",
    homeError: "Error generating the quiz. Please try again.",
    homeStep1: "1. Choose the number of questions:",
    homeStep2: "2. Select a mode:",
    randomQuiz: "Random Quiz",
    topicQuiz: "Choose by Topic",
    hashtagQuiz: "Search by Hashtag",
    selectTopicsTitle: "Select one or more topics:",
    startTopicQuiz: "Start Topic Quiz",
    searchByHashtagTitle: "Search by tag (e.g., p-value, clinical trial):",
    searchPlaceholder: "#logisticregression",
    searchAndStart: "Search and Start",

    // Loading
    loadingMessage: "Generating your {numQuestions}-question quiz with AI...",

    // QuizScreen
    progress: "Progress",
    correctExplanation: "✓ Why it's correct ({answer}):",
    incorrectExplanation: "✗ Why they are not:",
    previous: "Previous",
    next: "Next",
    finish: "Finish",

    // ResultsScreen
    resultsTitle: "Final Results",
    correctAnswers: "Correct",
    percentage: "Percentage",
    timeTaken: "Time Taken",
    motivationLow: "Good start. Review the key concepts and try again.",
    motivationMid: "You're doing great. Let's polish the fine statistical details.",
    motivationHigh: "Excellent work! You are ready for more complex problems.",
    tryAgain: "Try Again",
    saveResults: "Save Results (.txt)",
  },
  de: {
    // HomeScreen
    homeTitle: "Fragen zum Lernen",
    homeSubtitle: "Biostatistik",
    homeAiDesigner: "— Von KI entworfen —",
    homeDescription: "Jede Frage hilft Ihnen, Schlüsselkonzepte der auf die Gesundheit angewandten Statistik zu festigen.",
    homeSupervision: "Inhalt betreut von Alejandro Suwezda, Kinderarzt und Dozent, spezialisiert auf Biostatistik und biomedizinische Datenanalyse.",
    homeError: "Fehler beim Erstellen des Quiz. Bitte versuchen Sie es erneut.",
    homeStep1: "1. Wählen Sie die Anzahl der Fragen:",
    homeStep2: "2. Wählen Sie einen Modus:",
    randomQuiz: "Zufälliges Quiz",
    topicQuiz: "Nach Thema wählen",
    hashtagQuiz: "Nach Hashtag suchen",
    selectTopicsTitle: "Wählen Sie ein oder mehrere Themen aus:",
    startTopicQuiz: "Themen-Quiz starten",
    searchByHashtagTitle: "Suche nach Tag (z. B. p-wert, klinische studie):",
    searchPlaceholder: "#logistischeregressionsanalyse",
    searchAndStart: "Suchen & Starten",

    // Loading
    loadingMessage: "Dein Quiz mit {numQuestions} Fragen wird mit KI generiert...",
    
    // QuizScreen
    progress: "Fortschritt",
    correctExplanation: "✓ Warum es richtig ist ({answer}):",
    incorrectExplanation: "✗ Warum sie es nicht sind:",
    previous: "Zurück",
    next: "Weiter",
    finish: "Beenden",
    
    // ResultsScreen
    resultsTitle: "Endergebnisse",
    correctAnswers: "Richtige",
    percentage: "Prozentsatz",
    timeTaken: "Benötigte Zeit",
    motivationLow: "Guter Anfang. Überprüfen Sie die Schlüsselkonzepte und versuchen Sie es erneut.",
    motivationMid: "Sehr gut. Lassen Sie uns die feinen statistischen Details verfeinern.",
    motivationHigh: "Hervorragende Leistung! Sie sind bereit für komplexere Probleme.",
    tryAgain: "Erneut versuchen",
    saveResults: "Ergebnisse speichern (.txt)",
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations['es'];

export const getTranslations = (lang: Language) => translations[lang];
