import React from 'react';

interface FinalProps {
  correctAnswers: number;
  totalQuestions: number;
}

const Final: React.FC<FinalProps> = ({ correctAnswers, totalQuestions }) => {
  const isPerfectScore = correctAnswers === totalQuestions;
  const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100);

  const getScoreMessage = () => {
    if (scorePercentage >= 90) return 'Excellent!';
    if (scorePercentage >= 70) return 'Good Job!';
    return 'Keep Trying!';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      <div className="max-w-md w-full bg-black rounded-3xl shadow-2xl border border-red-900/30 p-8 text-center">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-red-500 mb-4">
            Quiz Complete
          </h1>
          <p className="text-red-400 text-xl font-semibold">
            {getScoreMessage()}
          </p>
        </div>

        {/* Score Circle */}
        <div className="mb-8">
          <div className="relative w-36 h-36 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full bg-red-600 opacity-20"></div>
            <div className="absolute inset-2 rounded-full bg-black border-2 border-red-500 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-red-400">
                  {scorePercentage}%
                </div>
                <div className="text-xs text-gray-400 mt-1">SCORE</div>
              </div>
            </div>
          </div>

          <div className="bg-black rounded-2xl p-6 border border-red-900/30 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Correct Answers:</span>
              <span className="font-bold text-red-400 text-xl">
                {correctAnswers}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">Total Questions:</span>
              <span className="font-bold text-white text-xl">
                {totalQuestions}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Progress</span>
                <span>{correctAnswers}/{totalQuestions}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div
                  className="bg-red-600 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${scorePercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Perfect Score Message */}
        {isPerfectScore && (
          <div className="bg-red-600 text-white rounded-2xl p-4 border border-red-500">
            <p className="font-bold text-lg">Perfect Score!</p>
            <p className="text-sm mt-2 text-red-200">
              You answered all {totalQuestions} questions correctly!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Final;
