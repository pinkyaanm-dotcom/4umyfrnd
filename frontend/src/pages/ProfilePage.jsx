import { useEffect, useState } from 'react';
import { User, Award, MessageSquare } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';

export default function ProfilePage() {
  const { user } = useAuth();
  const [quizHistory, setQuizHistory] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    api
      .get('/quizzes/history')
      .then((res) => setQuizHistory(res.data || []))
      .catch(() => {});
    api
      .get('/chat-history')
      .then((res) => setChatHistory(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl gradient-brand text-white flex items-center gap-4 shadow-md">
        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-extrabold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-extrabold">{user?.name}</h1>
          <p className="text-sm text-blue-100">
            {user?.email} • {user?.semester || 'Diploma AI'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="font-bold text-base flex items-center gap-2">
            <Award className="w-4 h-4 text-indigo-500" />
            Quiz History
          </h2>
          {quizHistory.length === 0 ? (
            <p className="text-xs text-slate-500">No quizzes submitted yet.</p>
          ) : (
            <div className="space-y-2">
              {quizHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold">{item.quizName}</span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 font-bold">
                    {item.score} / {item.total}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="font-bold text-base flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-500" />
            Recent AI Study Buddy Questions
          </h2>
          {chatHistory.length === 0 ? (
            <p className="text-xs text-slate-500">No saved questions yet.</p>
          ) : (
            <div className="space-y-2">
              {chatHistory.slice(0, 5).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1"
                >
                  <p className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Q: {item.question}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 line-clamp-2">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
