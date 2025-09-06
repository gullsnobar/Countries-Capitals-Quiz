import React from 'react';

interface ResultProps {
  correctAnswers: number;
  wrongAnswers: number;
  totalQuestions: number;
  handleRestart: () => void;
}

const Result: React.FC<ResultProps> = ({
  correctAnswers,
  wrongAnswers,
  totalQuestions,
  handleRestart,
}) => {
  const hasAnswers = correctAnswers > 0 || wrongAnswers > 0;

  if (!hasAnswers) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div className="bg-gradient-to-br from-gray-800 to-black rounded-3xl shadow-xl border border-red-900/30 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-black p-4 text-center border-b border-red-500/30">
          <h3 className="text-white text-xl font-bold">Quiz Progress</h3>
        </div>

        <div className="p-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Statistics Section */}
            <div className="flex-1 w-full">
              <div className="flex items-center justify-center gap-8 mb-6">
                {/* Correct Answers */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-800 rounded-full flex items-center justify-center border-2 border-green-400">
                    <span className="text-white text-xl font-bold">✓</span>
                  </div>
                  <div className="text-center">
                    <div className="text-green-400 font-semibold text-sm">Correct</div>
                    <div className="text-2xl font-bold text-green-400">{correctAnswers}</div>
                    <div className="text-green-300 text-xs">Answers</div>
                  </div>
                </div>

                {/* Wrong Answers */}
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-800 rounded-full flex items-center justify-center border-2 border-red-400">
                    <span className="text-white text-xl font-bold">✗</span>
                  </div>
                  <div className="text-center">
                    <div className="text-red-400 font-semibold text-sm">Wrong</div>
                    <div className="text-2xl font-bold text-red-400">{wrongAnswers}</div>
                    <div className="text-red-300 text-xs">Answers</div>
                  </div>
                </div>
              </div>

              {/* Total Progress */}
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-4 border border-red-900/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300 font-medium">Total Progress</span>
                  <span className="text-white font-bold">
                    {correctAnswers + wrongAnswers} / {totalQuestions}
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-red-600 to-red-800 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${((correctAnswers + wrongAnswers) / totalQuestions) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Restart Button */}
            <div className="flex-shrink-0 mt-4 lg:mt-0">
              <button
                onClick={handleRestart}
                className="group relative px-6 py-3 bg-gradient-to-r from-green-600 to-green-800 hover:from-green-500 hover:to-green-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-500/50 border border-green-400"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold">Restart Quiz</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;