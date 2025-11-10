
import React from 'react';

interface ScoreboardProps {
  score: number;
  totalQuestions: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, totalQuestions }) => {
  return (
    <div className="flex justify-between items-center bg-slate-700/50 rounded-lg p-3 text-lg">
      <div className="flex flex-col items-center">
        <span className="text-sm font-medium text-slate-400">SCORE</span>
        <span className="text-2xl font-bold text-cyan-400">{score}</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-sm font-medium text-slate-400">QUESTIONS</span>
        <span className="text-2xl font-bold text-slate-300">{totalQuestions}</span>
      </div>
    </div>
  );
};

export default Scoreboard;
   