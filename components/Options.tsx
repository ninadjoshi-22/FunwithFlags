
import React from 'react';

interface OptionsProps {
  options: string[];
  correctAnswer: string;
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
}

const Options: React.FC<OptionsProps> = ({ options, correctAnswer, selectedAnswer, onSelect }) => {
  const getButtonClass = (option: string) => {
    const baseClass = "w-full text-left p-4 rounded-lg text-lg font-semibold transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800";

    if (!selectedAnswer) {
      return `${baseClass} bg-slate-700 hover:bg-cyan-500 hover:scale-105 active:scale-100`;
    }

    const isCorrect = option === correctAnswer;
    const isSelected = option === selectedAnswer;

    if (isCorrect) {
      return `${baseClass} bg-green-500 scale-105 ring-2 ring-white cursor-not-allowed`;
    }
    if (isSelected) { // and incorrect
      return `${baseClass} bg-red-500 cursor-not-allowed`;
    }
    
    return `${baseClass} bg-slate-600 opacity-60 cursor-not-allowed`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 gap-4 w-full max-w-md">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          disabled={!!selectedAnswer}
          className={getButtonClass(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Options;
   