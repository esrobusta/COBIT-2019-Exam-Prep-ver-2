
import React, { useState, useCallback } from 'react';
import { STUDY_NOTES } from './constants';
import { AppState, QuizProgress, ModuleData, QuizQuestion, UserAnswer } from './types';
import { generateModuleQuiz } from './geminiService';

// --- Sub-components ---

const Header: React.FC = () => (
  <header className="bg-slate-900 text-white py-6 px-4 shadow-lg sticky top-0 z-50">
    <div className="max-w-5xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">COBIT 2019 Exam Prep</h1>
          <p className="text-xs text-slate-400 font-medium">ISACA FOUNDATION TRAINING</p>
        </div>
      </div>
    </div>
  </header>
);

const HomeView: React.FC<{ onSelectModule: (m: ModuleData) => void }> = ({ onSelectModule }) => (
  <div className="max-w-5xl mx-auto p-6">
    <div className="mb-10">
      <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Study Modules</h2>
      <p className="text-slate-600">Select a module to generate an AI-powered practice quiz based on official COBIT 2019 notes.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {STUDY_NOTES.map((m) => (
        <button
          key={m.id}
          onClick={() => onSelectModule(m)}
          className="group relative flex flex-col items-start p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-400 transition-all text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="text-6xl font-black text-slate-900">{m.id}</span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 mb-4">
            Module {m.id}
          </span>
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{m.title}</h3>
          <p className="mt-2 text-sm text-slate-500 line-clamp-2">Master concepts related to {m.title.toLowerCase()} for the COBIT 2019 Foundation exam.</p>
          <div className="mt-6 flex items-center text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
            Start Quiz
            <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </div>
        </button>
      ))}
    </div>
  </div>
);

const QuizView: React.FC<{ 
  progress: QuizProgress, 
  onAnswer: (qIndex: number, aIndex: number) => void,
  onSubmit: () => void
}> = ({ progress, onAnswer, onSubmit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion = progress.questions[currentIndex];
  const selectedAnswer = progress.userAnswers.find(a => a.questionIndex === currentIndex)?.selectedIndex;

  if (!currentQuestion) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm font-semibold text-slate-500">Question {currentIndex + 1} of {progress.questions.length}</span>
        <div className="flex-1 mx-6 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300" 
            style={{ width: `${((currentIndex + 1) / progress.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-8 leading-relaxed">
          {currentQuestion.question}
        </h3>
        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(currentIndex, idx)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                selectedAnswer === idx 
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-sm' 
                  : 'border-slate-100 hover:border-slate-300 bg-white text-slate-700'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                selectedAnswer === idx ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 text-slate-400'
              }`}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span className="font-medium">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(prev => prev - 1)}
          className="px-6 py-2 rounded-xl font-semibold text-slate-600 disabled:opacity-30 hover:bg-slate-100 transition-colors"
        >
          Previous
        </button>
        {currentIndex === progress.questions.length - 1 ? (
          <button
            onClick={onSubmit}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={() => setCurrentIndex(prev => prev + 1)}
            className="px-8 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-all"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
};

const ResultView: React.FC<{ progress: QuizProgress, onReview: () => void, onReset: () => void }> = ({ progress, onReview, onReset }) => {
  const percentage = Math.round((progress.score / progress.questions.length) * 100);
  const isReady = percentage >= 65;

  return (
    <div className="max-w-2xl mx-auto p-6 text-center">
      <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full mb-8 ${isReady ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        <span className="text-4xl font-black">{percentage}%</span>
      </div>
      <h2 className="text-3xl font-bold text-slate-800 mb-2">
        {isReady ? 'Module Readiness Demonstrated' : 'Further Study Recommended'}
      </h2>
      <p className="text-slate-500 mb-10 max-w-md mx-auto">
        You scored {progress.score} out of {progress.questions.length}. {isReady ? 'You have a solid grasp of this module\'s concepts.' : 'Review the study notes and attempt the quiz again to improve your understanding.'}
      </p>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onReview}
          className="p-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          Review Answers
        </button>
        <button
          onClick={onReset}
          className="p-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-colors"
        >
          Back to Modules
        </button>
      </div>
    </div>
  );
};

const ReviewView: React.FC<{ progress: QuizProgress, onClose: () => void }> = ({ progress, onClose }) => (
  <div className="max-w-4xl mx-auto p-6">
    <div className="flex items-center justify-between mb-8">
      <h2 className="text-2xl font-bold text-slate-800">Quiz Review</h2>
      <button onClick={onClose} className="text-blue-600 font-bold hover:underline">Done Reviewing</button>
    </div>
    <div className="space-y-8">
      {progress.questions.map((q, qIdx) => {
        const userAns = progress.userAnswers.find(a => a.questionIndex === qIdx)?.selectedIndex;
        const isCorrect = userAns === q.correctIndex;

        return (
          <div key={qIdx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-start gap-4 mb-4">
              <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {qIdx + 1}
              </span>
              <p className="font-bold text-slate-800 pt-1 leading-snug">{q.question}</p>
            </div>
            
            <div className="space-y-2 ml-12 mb-6">
              {q.options.map((opt, oIdx) => (
                <div 
                  key={oIdx} 
                  className={`p-3 rounded-lg text-sm border ${
                    oIdx === q.correctIndex 
                      ? 'bg-green-50 border-green-200 text-green-800' 
                      : oIdx === userAns 
                        ? 'bg-red-50 border-red-200 text-red-800' 
                        : 'bg-slate-50 border-slate-100 text-slate-600'
                  }`}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + oIdx)}.</span> {opt}
                  {oIdx === q.correctIndex && <span className="ml-2 font-bold">(Correct)</span>}
                  {oIdx === userAns && oIdx !== q.correctIndex && <span className="ml-2 font-bold">(Your Choice)</span>}
                </div>
              ))}
            </div>

            <div className="ml-12 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm font-bold text-blue-900 mb-1">Explanation</p>
              <p className="text-sm text-blue-800 mb-3">{q.explanation}</p>
              <div className="pt-3 border-t border-blue-200">
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">Conceptual Rationale</p>
                <p className="text-sm italic text-blue-800">{q.rationale}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
    <div className="mt-10 mb-20 text-center">
      <button
        onClick={onClose}
        className="px-12 py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-xl"
      >
        Finish Review
      </button>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [view, setView] = useState<AppState>('HOME');
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState<QuizProgress>({
    currentModule: null,
    questions: [],
    userAnswers: [],
    score: 0
  });

  const handleSelectModule = async (module: ModuleData) => {
    setIsLoading(true);
    try {
      const generatedQuestions = await generateModuleQuiz(module);
      setProgress({
        currentModule: module,
        questions: generatedQuestions,
        userAnswers: [],
        score: 0
      });
      setView('QUIZ');
    } catch (err) {
      alert("Failed to generate quiz. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (qIndex: number, aIndex: number) => {
    setProgress(prev => {
      const existing = prev.userAnswers.filter(a => a.questionIndex !== qIndex);
      return {
        ...prev,
        userAnswers: [...existing, { questionIndex: qIndex, selectedIndex: aIndex }]
      };
    });
  };

  const handleSubmit = () => {
    let score = 0;
    progress.questions.forEach((q, idx) => {
      const userAns = progress.userAnswers.find(a => a.questionIndex === idx);
      if (userAns?.selectedIndex === q.correctIndex) {
        score++;
      }
    });
    setProgress(prev => ({ ...prev, score }));
    setView('RESULT');
  };

  const reset = () => {
    setView('HOME');
    setProgress({
      currentModule: null,
      questions: [],
      userAnswers: [],
      score: 0
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-1 pb-20">
        {isLoading && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <h3 className="text-xl font-bold text-slate-800">Generating Expert Quiz...</h3>
            <p className="text-slate-500">Our AI is drafting 10 COBIT 2019 exam-style questions.</p>
          </div>
        )}

        {view === 'HOME' && <HomeView onSelectModule={handleSelectModule} />}
        {view === 'QUIZ' && (
          <QuizView 
            progress={progress} 
            onAnswer={handleAnswer} 
            onSubmit={handleSubmit} 
          />
        )}
        {view === 'RESULT' && (
          <ResultView 
            progress={progress} 
            onReview={() => setView('REVIEW')} 
            onReset={reset} 
          />
        )}
        {view === 'REVIEW' && (
          <ReviewView 
            progress={progress} 
            onClose={() => setView('RESULT')} 
          />
        )}
      </main>

      <footer className="py-8 bg-white border-t border-slate-200 text-center">
        <p className="text-xs text-slate-400 font-medium tracking-widest uppercase">
          COBIT® 2019 Study Engine • Powered by Gemini AI
        </p>
      </footer>
    </div>
  );
}
