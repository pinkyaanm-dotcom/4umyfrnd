import { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';

const quizBank = {
  'AI Fundamentals Quiz': [
    {
      q: 'What does AI stand for?',
      options: ['Automated Internet', 'Artificial Intelligence', 'Advanced Interface', 'Applied Informatics'],
      answer: 1,
      explanation: 'AI stands for Artificial Intelligence—making computers smart like humans.',
    },
    {
      q: 'Which of these is a real-life example of AI?',
      options: ['A normal calculator', 'Voice assistant like Siri or Alexa', 'A blank notepad', 'A USB cable'],
      answer: 1,
      explanation: 'Voice assistants understand human speech using AI.',
    },
    {
      q: 'Narrow AI is designed to:',
      options: ['Do one specific task well', 'Replace all humans', 'Control the weather', 'Run without electricity'],
      answer: 0,
      explanation: 'Narrow AI (Weak AI) focuses on one task, like face unlock or spam filtering.',
    },
  ],
  'Python Programming Quiz': [
    {
      q: 'Which symbol is used for comments in Python?',
      options: ['//', '/*', '#', '<!--'],
      answer: 2,
      explanation: 'In Python, # starts a single-line comment.',
    },
    {
      q: 'What is the output of print(2 + 3 * 2)?',
      options: ['10', '8', '12', '6'],
      answer: 1,
      explanation: 'Multiplication happens before addition: 3 * 2 = 6, then 2 + 6 = 8.',
    },
    {
      q: 'Which function displays output in Python?',
      options: ['echo()', 'printf()', 'print()', 'show()'],
      answer: 2,
      explanation: 'print() is the built-in Python function to display output.',
    },
  ],
  'Machine Learning Quiz': [
    {
      q: 'In Supervised Learning, the training data has:',
      options: ['No labels', 'Input and correct output labels', 'Only images', 'No numbers'],
      answer: 1,
      explanation: 'Supervised learning learns from labeled examples (input + correct answer).',
    },
    {
      q: 'Which library is most popular for basic ML in Python?',
      options: ['Scikit-Learn', 'Bootstrap', 'Express', 'HTML5'],
      answer: 0,
      explanation: 'Scikit-Learn is the go-to Python library for Machine Learning.',
    },
  ],
  'Data Science Quiz': [
    {
      q: 'Which Python library is mainly used for tables (DataFrames)?',
      options: ['Pandas', 'Flask', 'React', 'CSS'],
      answer: 0,
      explanation: 'Pandas is used to load, clean, and analyze tabular data.',
    },
    {
      q: 'What is Data Cleaning?',
      options: ['Deleting the database', 'Fixing missing or wrong values', 'Washing the laptop', 'Writing HTML'],
      answer: 1,
      explanation: 'Data cleaning prepares messy data so AI models can learn accurately.',
    },
  ],
  'HTML and CSS Quiz': [
    {
      q: 'Which HTML tag creates the largest heading?',
      options: ['<h6>', '<head>', '<h1>', '<p>'],
      answer: 2,
      explanation: '<h1> is the largest and most important heading tag.',
    },
    {
      q: 'What does CSS stand for?',
      options: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Simple Styles', 'Code Styling System'],
      answer: 1,
      explanation: 'CSS stands for Cascading Style Sheets.',
    },
  ],
  'JavaScript Quiz': [
    {
      q: 'Which keyword declares a variable that cannot be reassigned?',
      options: ['let', 'var', 'const', 'static'],
      answer: 2,
      explanation: 'const creates a constant variable that cannot be reassigned.',
    },
    {
      q: 'Which method prints a message in the browser console?',
      options: ['console.log()', 'print()', 'alert.box()', 'log.text()'],
      answer: 0,
      explanation: 'console.log() prints messages to the developer console.',
    },
  ],
};

export default function QuizzesPage() {
  const { user } = useAuth();
  const quizNames = Object.keys(quizBank);
  const [activeQuiz, setActiveQuiz] = useState(quizNames[0]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = quizBank[activeQuiz];

  const handleSelect = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const score = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.answer ? acc + 1 : acc),
    0
  );

  const handleSubmit = async () => {
    setSubmitted(true);
    if (user) {
      api
        .post('/quizzes/submit', {
          quizName: activeQuiz,
          score,
          total: questions.length,
        })
        .catch(() => {});
    }
  };

  const handleReset = (quizName = activeQuiz) => {
    setActiveQuiz(quizName);
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-indigo-600" />
          Practice Quizzes
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Test your knowledge for Diploma AI exams with instant simple-English explanations.
        </p>
      </div>

      {/* Quiz Tabs */}
      <div className="flex flex-wrap gap-2">
        {quizNames.map((name) => (
          <button
            key={name}
            onClick={() => handleReset(name)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeQuiz === name
                ? 'gradient-brand text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const userChoice = answers[qIdx];
          return (
            <div
              key={q.q}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm"
            >
              <p className="font-bold text-sm">
                {qIdx + 1}. {q.q}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isSelected = userChoice === optIdx;
                  const isCorrect = q.answer === optIdx;
                  let btnClass =
                    'border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-slate-50 dark:bg-slate-800/50';
                  if (submitted) {
                    if (isCorrect) {
                      btnClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300';
                    } else if (isSelected && !isCorrect) {
                      btnClass = 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300';
                    }
                  } else if (isSelected) {
                    btnClass = 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300';
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-all ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 p-3 rounded-xl">
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit / Result */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {submitted ? (
          <>
            <div>
              <p className="text-lg font-extrabold">
                Your Score: {score} / {questions.length}
              </p>
              <p className="text-xs text-slate-500">
                {score === questions.length
                  ? 'Awesome job! You got 100%!'
                  : 'Good effort! Review the explanations above and try again.'}
              </p>
            </div>
            <button
              onClick={() => handleReset(activeQuiz)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl gradient-brand text-white text-xs font-semibold"
            >
              <RotateCcw className="w-4 h-4" />
              Try Again
            </button>
          </>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl gradient-brand text-white text-sm font-semibold shadow-sm hover:opacity-95"
          >
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
