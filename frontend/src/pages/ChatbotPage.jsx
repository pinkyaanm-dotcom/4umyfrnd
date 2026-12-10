import { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Plus,
  Trash2,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { askStudyBuddy } from '../services/aiService';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';

const suggestedQuestions = [
  'What is Artificial Intelligence?',
  'Explain Machine Learning in simple English.',
  'What is Python?',
  'What is Deep Learning?',
  'Explain Neural Networks.',
  'How do I create a website?',
  'How do I fix a Python error?',
];

export default function ChatbotPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am **MY FRND AI**, your personal Study Buddy. Ask me anything about AI, Python, Machine Learning, Websites, or Diploma exams. I will explain everything in very simple English!',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setErrorMsg('');
    const newUserMsg = { role: 'user', content: query };
    const updatedMessages = [...messages, newUserMsg];
    setMessages(updatedMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const historyPayload = updatedMessages.slice(-8).map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const data = await askStudyBuddy(query, historyPayload);

      const botReply = {
        role: 'assistant',
        content: data.reply || 'Sorry, I could not generate an answer.',
      };
      setMessages((prev) => [...prev, botReply]);

      // Save chat to MongoDB if logged in
      if (user) {
        api
          .post('/chat-history', {
            question: query,
            answer: botReply.content,
          })
          .catch(() => {});
      }
    } catch (err) {
      const serverMsg =
        err.response?.data?.error ||
        'Could not connect to MY FRND AI service. Make sure the Python Flask server is running on port 5001 and GEMINI_API_KEY is set.';
      setErrorMsg(serverMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleNewChat = () => {
    setErrorMsg('');
    setMessages([
      {
        role: 'assistant',
        content:
          'Started a fresh conversation! What topic would you like to learn today?',
      },
    ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7.5rem)] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center text-white shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base">MY FRND AI – Your Personal Study Buddy</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Simple English • Step-by-step • Exam &amp; Coding Help
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleNewChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New Chat
          </button>
          <button
            onClick={handleNewChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
        <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            onClick={() => handleSend(q)}
            className="shrink-0 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'gradient-brand text-white rounded-br-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm'
              }`}
            >
              <div>{msg.content}</div>
              {msg.role === 'assistant' && (
                <div className="mt-2 flex justify-end">
                  <button
                    onClick={() => handleCopy(msg.content, idx)}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy answer</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl px-4 py-3 flex items-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
              <span>MY FRND AI is thinking...</span>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">AI Service Notice</p>
              <p className="mt-0.5">{errorMsg}</p>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-slate-900"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask any question in simple English..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 text-sm outline-none transition-all"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-4 py-2.5 rounded-xl gradient-brand text-white font-semibold text-sm flex items-center gap-1.5 disabled:opacity-50 hover:opacity-95 transition-opacity"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
}
