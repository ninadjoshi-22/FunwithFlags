import React from 'react';

interface ResultIndicatorProps {
    isCorrect: boolean | null;
    selectedAnswer: string | null;
}

const ResultIndicator: React.FC<ResultIndicatorProps> = ({ isCorrect, selectedAnswer }) => {
    if (selectedAnswer === null || isCorrect === null) {
        return <div className="h-10 mt-4"></div>; // Placeholder to prevent layout shift
    }

    const text = isCorrect ? "Bazinga! It's correct!" : "Uh oh, wrong!";
    const textColor = isCorrect ? 'text-green-400' : 'text-red-400';
    const icon = isCorrect ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );

    return (
        <div
            className={`flex items-center justify-center h-10 mt-4 text-xl font-bold ${textColor} animate-fade-in`}
            aria-live="polite"
        >
            {icon}
            <span>{text}</span>
        </div>
    );
};

export default ResultIndicator;
