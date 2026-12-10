import { Link } from 'react-router-dom';
import {
  Bot,
  Wrench,
  BookOpen,
  Globe,
  Code2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Flame,
  Clock,
} from 'lucide-react';

const quickCards = [
  {
    title: 'MY FRND AI Chatbot',
    desc: 'Ask any doubt in simple English. Get step-by-step answers and code help.',
    to: '/chatbot',
    icon: Bot,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'AI Tools Directory',
    desc: 'Explore ChatGPT, Gemini, GitHub Copilot, Canva AI, and more.',
    to: '/ai-tools',
    icon: Wrench,
    color: 'from-indigo-500 to-purple-600',
  },
  {
    title: 'AI Books Library',
    desc: 'Discover beginner-friendly books for AI, Python, ML, and Math.',
    to: '/ai-books',
    icon: BookOpen,
    color: 'from-purple-500 to-pink-600',
  },
  {
    title: 'Create Websites with AI',
    desc: 'Learn HTML, CSS, JS, React, and how to build sites using AI prompts.',
    to: '/create-website',
    icon: Globe,
    color: 'from-sky-500 to-blue-600',
  },
  {
    title: 'Coding Learning Lab',
    desc: 'Practice Python, C, Java, SQL, ML & DL with a live Python runner.',
    to: '/coding-lab',
    icon: Code2,
    color: 'from-violet-500 to-purple-600',
  },
  {
    title: 'Practice Quizzes',
    desc: 'Test your knowledge for Diploma exams with instant explanations.',
    to: '/quizzes',
    icon: HelpCircle,
    color: 'from-emerald-500 to-teal-600',
  },
];

const recentTutorials = [
  { title: 'Python Variables & Data Types', tag: 'Python', time: '5 min read', to: '/coding-lab' },
  { title: 'What is Machine Learning?', tag: 'AI / ML', time: '7 min read', to: '/coding-lab' },
  { title: 'Build a Portfolio with AI Prompts', tag: 'Web Dev', time: '10 min read', to: '/create-website' },
];

const popularTopics = [
  'Artificial Intelligence',
  'Python Basics',
  'Machine Learning',
  'Neural Networks',
  'HTML & CSS',
  'SQL Queries',
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl gradient-brand p-6 sm:p-10 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Your AI Learning Friend – Learn, Explore, Code &amp; Grow.</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome to 4U MY FRND!
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Specially built for Diploma Artificial Intelligence students. Every topic is explained
            in <strong>very simple English</strong> with real-life examples, step-by-step code, and
            an AI Study Buddy ready to help 24/7.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/chatbot"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-indigo-700 font-semibold text-sm shadow-md hover:bg-blue-50 transition-colors"
            >
              <Bot className="w-4 h-4" />
              Ask MY FRND AI
            </Link>
            <Link
              to="/coding-lab"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-colors"
            >
              Start Coding Lab
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Feature Cards */}
      <section>
        <h2 className="text-xl font-bold mb-4">Explore Learning Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white mb-4 shadow-sm group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Open module</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bottom Grid: Recent Tutorials & Popular Topics */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-indigo-500" />
            <h3 className="font-bold text-base">Recently Added Tutorials</h3>
          </div>
          <div className="space-y-3">
            {recentTutorials.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
              >
                <div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.time}</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                  {item.tag}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-4 h-4 text-orange-500" />
            <h3 className="font-bold text-base">Popular Learning Topics</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {popularTopics.map((topic) => (
              <Link
                key={topic}
                to={`/coding-lab?search=${encodeURIComponent(topic)}`}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                {topic}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
