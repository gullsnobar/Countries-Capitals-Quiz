import React from 'react';
import Flag from 'react-world-flags';

interface Country {
  country: string;
  capital: string;
  flag: string;
}

interface QuestionProps {
  country: Country;
  options: string[];
  isCorrect: boolean | null;
  selectedAnswer: string | null;
  handleAnswer: (selectedCapital: string) => void;
}

const Questions: React.FC<QuestionProps> = ({
  country,
  options,
  selectedAnswer,
  handleAnswer,
}) => {
  return (
    <div className="max-w-2xl mx-auto p-6 bg-gradient-to-br from-gray-800 to-black rounded-3xl shadow-2xl border border-red-900/30">
      {/* Country Flag and Name Section */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="relative mb-6">
          <div className="absolute -inset-2 bg-gradient-to-r from-red-600 to-black rounded-2xl blur opacity-30"></div>
          <div className="relative bg-gradient-to-r from-gray-900 to-black rounded-2xl p-3 border border-red-500/50">
            <Flag
              code={country.flag}
              alt={`Flag of ${country.country}`}
              className="w-40 h-28 object-cover rounded-xl shadow-lg border-2 border-red-400"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            What is the capital of
          </h2>
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-red-500 to-red-800 bg-clip-text text-transparent">
            {country.country}?
          </h1>
        </div>
      </div>

      {/* Answer Options */}
      <div className="grid gap-4">
        {options.map((option, index) => {
          let buttonClass = '';
          let isDisabled = false;

          if (selectedAnswer) {
            isDisabled = true;
            if (option === country.capital) {
              // Correct answer - green
              buttonClass = 'bg-gradient-to-r from-green-600 to-green-800 text-white border-green-500 transform scale-105';
            } else if (option === selectedAnswer) {
              // Wrong selected answer - red
              buttonClass = 'bg-gradient-to-r from-red-600 to-red-800 text-white border-red-500';
            } else {
              // Other unselected options - muted
              buttonClass = 'bg-gradient-to-r from-gray-700 to-gray-900 text-gray-400 border-gray-600';
            }
          } else {
            // Default state - interactive
            buttonClass = 'bg-gradient-to-r from-red-600 to-black hover:from-red-500 hover:to-red-900 text-white border-red-500 hover:border-red-400 transform hover:scale-105 active:scale-95';
          }

          return (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              disabled={isDisabled}
              className={`
                relative w-full py-4 px-6 rounded-2xl font-semibold text-lg
                border-2 shadow-lg transition-all duration-300 ease-out
                disabled:cursor-not-allowed
                focus:outline-none focus:ring-4 focus:ring-red-500/50
                ${buttonClass}
              `}
            >
              <span className="flex items-center justify-between">
                <span className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </span>
                
                {selectedAnswer && option === country.capital && (
                  <span className="text-2xl font-bold">✓</span>
                )}
                {selectedAnswer && option === selectedAnswer && option !== country.capital && (
                  <span className="text-2xl font-bold">✗</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback Message */}
      {selectedAnswer && (
        <div className="mt-6 p-4 rounded-2xl text-center">
          {selectedAnswer === country.capital ? (
            <div className="text-green-400">
              <p className="text-xl font-semibold">Correct!</p>
              <p className="text-sm text-green-300 mt-1">Well done!</p>
            </div>
          ) : (
            <div className="text-red-400">
              <p className="text-xl font-semibold">Incorrect!</p>
              <p className="text-sm text-red-300 mt-1">
                The correct answer is <span className="font-bold text-white">{country.capital}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Questions;