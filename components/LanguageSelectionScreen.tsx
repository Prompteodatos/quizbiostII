import React from 'react';

interface LanguageSelectionScreenProps {
  onSelectLanguage: (language: string) => void;
}

const LanguageSelectionScreen: React.FC<LanguageSelectionScreenProps> = ({ onSelectLanguage }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="max-w-md w-full bg-slate-800 p-8 rounded-xl shadow-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-sky-300">
          Selecciona tu idioma
        </h1>
        <h2 className="text-xl text-slate-300 mt-2">
          Choose your language
        </h2>
        <h2 className="text-xl text-slate-300 mt-1">
          Wähle deine Sprache
        </h2>

        <div className="mt-10 flex flex-col gap-4">
          <button
            onClick={() => onSelectLanguage('es')}
            className="w-full px-8 py-4 bg-sky-600 hover:bg-sky-500 rounded-lg font-semibold text-xl text-white transition-transform transform hover:scale-105"
          >
            Castellano
          </button>
          <button
            onClick={() => onSelectLanguage('en')}
            className="w-full px-8 py-4 bg-sky-600 hover:bg-sky-500 rounded-lg font-semibold text-xl text-white transition-transform transform hover:scale-105"
          >
            English
          </button>
          <button
            onClick={() => onSelectLanguage('de')}
            className="w-full px-8 py-4 bg-sky-600 hover:bg-sky-500 rounded-lg font-semibold text-xl text-white transition-transform transform hover:scale-105"
          >
            Deutsch
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionScreen;
