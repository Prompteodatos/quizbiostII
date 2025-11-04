import React, { useState, useCallback, useMemo } from 'react';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import LanguageSelectionScreen from './components/LanguageSelectionScreen';
import { AppState, QuizMode, Question, UserAnswer } from './types';
import { generateQuiz } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';
import { getTranslations, Language } from './i18n';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.Home);
  const [quizMode, setQuizMode] = useState<QuizMode | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [numQuestions, setNumQuestions] = useState<number>(10);
  const [language, setLanguage] = useState<Language | null>(null);

  const t = useMemo(() => language ? getTranslations(language) : getTranslations('es'), [language]);

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
  };

  const handleStartQuiz = useCallback(async (mode: QuizMode, options?: { topics?: string[], hashtag?: string }) => {
    if (!language) return;
    setIsLoading(true);
    setError(null);
    setQuizMode(mode);
    try {
      const generatedQuestions = await generateQuiz(mode, numQuestions, language, options);
      setQuestions(generatedQuestions);
      setUserAnswers(new Array(generatedQuestions.length).fill(null));
      setAppState(AppState.Quiz);
    } catch (err) {
      setError(t.homeError);
      console.error(err);
      setAppState(AppState.Home);
    } finally {
      setIsLoading(false);
    }
  }, [numQuestions, language, t.homeError]);

  const handleFinishQuiz = useCallback((finalAnswers: UserAnswer[], time: number) => {
    setUserAnswers(finalAnswers);
    setTimeTaken(time);
    setAppState(AppState.Results);
  }, []);

  const handleRestart = useCallback(() => {
    setQuestions([]);
    setUserAnswers([]);
    setTimeTaken(0);
    setQuizMode(null);
    setError(null);
    setAppState(AppState.Home);
    setLanguage(null); // Go back to language selection
  }, []);

  const renderContent = () => {
    if (!language) {
      return <LanguageSelectionScreen onSelectLanguage={handleLanguageSelect as (lang: string) => void} />;
    }

    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <LoadingSpinner />
          <p className="mt-4 text-sky-300">{t.loadingMessage.replace('{numQuestions}', String(numQuestions))}</p>
        </div>
      );
    }

    switch (appState) {
      case AppState.Home:
        return <HomeScreen onStartQuiz={handleStartQuiz} error={error} numQuestions={numQuestions} onNumQuestionsChange={setNumQuestions} t={t} language={language} />;
      case AppState.Quiz:
        return <QuizScreen questions={questions} onFinish={handleFinishQuiz} t={t} />;
      case AppState.Results:
        return <ResultsScreen questions={questions} userAnswers={userAnswers} timeTaken={timeTaken} onRestart={handleRestart} quizMode={quizMode} t={t} />;
      default:
        return <HomeScreen onStartQuiz={handleStartQuiz} error={error} numQuestions={numQuestions} onNumQuestionsChange={setNumQuestions} t={t} language={language}/>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 md:p-8 flex flex-col">
      <main className="flex-grow flex flex-col">
        {renderContent()}
      </main>
      <footer className="text-center text-slate-400 text-sm mt-8 pt-4 border-t border-slate-700">
        <p>En caso de alguna duda con respecto a las preguntas y sus respuestas, escribir a <a href="mailto:alejandrosuwezda@gmail.com" className="text-sky-400 hover:underline">alejandrosuwezda@gmail.com</a>.</p>
        <p className="mt-2">© 2025 Alejandro Suwezda</p>
      </footer>
    </div>
  );
};

export default App;
