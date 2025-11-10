
import React from 'react';

interface FlagDisplayProps {
  countryCode: string;
  countryName: string;
}

const FlagDisplay: React.FC<FlagDisplayProps> = ({ countryCode, countryName }) => {
  const flagUrl = `https://flagcdn.com/w320/${countryCode}.png`;

  return (
    <div className="flex justify-center items-center h-48">
      <img
        src={flagUrl}
        alt={`Flag of ${countryName}`}
        className="max-h-full max-w-full object-contain rounded-lg shadow-lg border-4 border-slate-600"
      />
    </div>
  );
};

export default FlagDisplay;
   