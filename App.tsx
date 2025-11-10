import React, { useState, useEffect, useCallback } from 'react';
import { fetchAllCountries } from './services/geminiService';
import { QuizQuestion, Country } from './types';
import Scoreboard from './components/Scoreboard';
import FlagDisplay from './components/FlagDisplay';
import Options from './components/Options';
import Loader from './components/Loader';
import ResultIndicator from './components/ResultIndicator';

// Utility function to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const App: React.FC = () => {
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const [allCountries, setAllCountries] = useState<Country[]>([]);
  const [remainingCountries, setRemainingCountries] = useState<Country[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);

  const prepareNextQuestion = useCallback(() => {
    if (remainingCountries.length === 0) {
      if (allCountries.length > 0) {
        setIsGameOver(true);
      }
      setIsLoading(false);
      return;
    }

    const correctCountry = remainingCountries[0];
    const distractors: string[] = [];
    
    while (distractors.length < 2) {
      const randomCountry = allCountries[Math.floor(Math.random() * allCountries.length)];
      if (randomCountry.name !== correctCountry.name && !distractors.includes(randomCountry.name)) {
        distractors.push(randomCountry.name);
      }
    }

    const options = shuffleArray([correctCountry.name, ...distractors]);

    setCurrentQuestion({
      countryName: correctCountry.name,
      countryCode: correctCountry.code,
      options: options,
    });
    setSelectedAnswer(null);
    setIsCorrect(null);
    setIsLoading(false);

  }, [remainingCountries, allCountries]);

  useEffect(() => {
    const initializeGame = async () => {
      try {
        const countries = await fetchAllCountries();
        setAllCountries(countries);
        setRemainingCountries(shuffleArray(countries));
      } catch (err) {
        setError('Failed to load country data. Please try refreshing the page.');
        console.error(err);
        setIsLoading(false);
      }
    };
    initializeGame();
  }, []);
  
  useEffect(() => {
      if (allCountries.length > 0) {
          prepareNextQuestion();
      }
  }, [remainingCountries, allCountries, prepareNextQuestion]);

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer) return;

    const correct = answer === currentQuestion?.countryName;
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    setTotalQuestions(prev => prev + 1);
    if (correct) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      setRemainingCountries(prev => prev.slice(1));
    }, 2000);
  };

  const handleResetGame = () => {
      setScore(0);
      setTotalQuestions(0);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setIsGameOver(false);
      setIsLoading(true);
      setRemainingCountries(shuffleArray(allCountries));
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 tracking-wider">
            Fun with Flags
          </h1>
          <p className="text-slate-400 mt-2">Guess the flag and test your knowledge!</p>
        </header>
        
        <main className="bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 relative overflow-hidden min-h-[500px] flex flex-col justify-center">
          <Scoreboard score={score} totalQuestions={totalQuestions} />
          
          <div className="mt-6">
            {isLoading && <Loader />}
            {error && <p className="text-center text-red-400">{error}</p>}
            
            {isGameOver && (
                 <div className="text-center animate-fade-in flex flex-col items-center gap-4">
                    <h2 className="text-3xl font-bold text-cyan-400">Game Over!</h2>
                    <p className="text-slate-300 text-lg">You've guessed all the flags. Well done!</p>
                    <p className="text-slate-300 text-lg">Final Score: <span className="font-bold text-white">{score} / {totalQuestions}</span></p>
                    <button 
                        onClick={handleResetGame}
                        className="mt-4 px-6 py-3 bg-cyan-500 text-white font-bold rounded-lg hover:bg-cyan-600 transition-colors duration-300 transform hover:scale-105"
                    >
                        Play Again
                    </button>
                 </div>
            )}
            
            {!isLoading && !error && !isGameOver && currentQuestion && (
              <>
                <div className="flex flex-col items-center gap-8 animate-fade-in">
                  <FlagDisplay countryCode={currentQuestion.countryCode} countryName={currentQuestion.countryName} />
                  <Options
                    options={currentQuestion.options}
                    correctAnswer={currentQuestion.countryName}
                    selectedAnswer={selectedAnswer}
                    onSelect={handleAnswerSelect}
                  />
                </div>
                 <ResultIndicator isCorrect={isCorrect} selectedAnswer={selectedAnswer} />
              </>
            )}
          </div>
        </main>
      </div>
       <footer className="text-center text-slate-500 mt-8 text-sm">
        <p>Powered by React, Tailwind CSS, and the Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;
