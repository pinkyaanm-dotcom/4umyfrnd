import { useState, useEffect } from 'react';
import { Search, BookOpen, ExternalLink } from 'lucide-react';
import api from '../services/api';

const categories = [
  'All',
  'Artificial Intelligence',
  'Python Programming',
  'Machine Learning',
  'Deep Learning',
  'Data Science',
  'Natural Language Processing',
  'Computer Vision',
  'Mathematics for AI',
  'Neural Networks',
];

const fallbackBooks = [
  {
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell & Peter Norvig',
    category: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    description: 'The most famous textbook on AI. It explains search, logic, and learning clearly.',
    topics: ['Intelligent Agents', 'Search Algorithms', 'Machine Learning'],
    link: 'https://aima.cs.berkeley.edu/',
    linkLabel: 'Official Book Site',
  },
  {
    title: 'Automate the Boring Stuff with Python',
    author: 'Al Sweigart',
    category: 'Python Programming',
    difficulty: 'Beginner',
    description: 'A super friendly book that teaches Python from zero using practical examples.',
    topics: ['Python Basics', 'Loops & Functions', 'Working with Files'],
    link: 'https://automatetheboringstuff.com/',
    linkLabel: 'Read Free Online (Official)',
  },
  {
    title: 'Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow',
    author: 'Aurélien Géron',
    category: 'Machine Learning',
    difficulty: 'Beginner to Intermediate',
    description: 'Learn Machine Learning by writing real Python code step by step.',
    topics: ['Regression', 'Classification', 'Neural Networks'],
    link: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/',
    linkLabel: 'Official O’Reilly Page',
  },
  {
    title: 'Deep Learning',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    category: 'Deep Learning',
    difficulty: 'Advanced',
    description: 'A complete guide to Deep Learning and Neural Networks, legally free to read online.',
    topics: ['Deep Networks', 'CNNs', 'RNNs'],
    link: 'https://www.deeplearningbook.org/',
    linkLabel: 'Read Free Online (Official)',
  },
  {
    title: 'Python Data Science Handbook',
    author: 'Jake VanderPlas',
    category: 'Data Science',
    difficulty: 'Beginner',
    description: 'Learn NumPy, Pandas, Matplotlib, and Scikit-Learn in simple, clear chapters.',
    topics: ['NumPy', 'Pandas', 'Data Visualization'],
    link: 'https://jakevanderplas.github.io/PythonDataScienceHandbook/',
    linkLabel: 'Read Free Online (Official)',
  },
  {
    title: 'Speech and Language Processing',
    author: 'Dan Jurafsky & James H. Martin',
    category: 'Natural Language Processing',
    difficulty: 'Intermediate',
    description: 'Learn how computers understand human language, chatbots, and transformers.',
    topics: ['Tokenization', 'Language Models', 'Transformers'],
    link: 'https://web.stanford.edu/~jurafsky/slp3/',
    linkLabel: 'Read Free Draft (Stanford)',
  },
  {
    title: 'Computer Vision: Algorithms and Applications',
    author: 'Richard Szeliski',
    category: 'Computer Vision',
    difficulty: 'Intermediate',
    description: 'Explains how computers see and understand images and videos.',
    topics: ['Image Processing', 'Object Detection', 'Feature Matching'],
    link: 'https://szeliski.org/Book/',
    linkLabel: 'Read Free Online (Official)',
  },
  {
    title: 'Mathematics for Machine Learning',
    author: 'Marc Peter Deisenroth, A. Aldo Faisal, Cheng Soon Ong',
    category: 'Mathematics for AI',
    difficulty: 'Beginner to Intermediate',
    description: 'Teaches Linear Algebra, Calculus, and Probability needed for AI.',
    topics: ['Vectors & Matrices', 'Probability', 'Optimization'],
    link: 'https://mml-book.github.io/',
    linkLabel: 'Read Free Online (Official)',
  },
  {
    title: 'Neural Networks and Deep Learning',
    author: 'Michael Nielsen',
    category: 'Neural Networks',
    difficulty: 'Beginner',
    description: 'A visual, beginner-friendly online book explaining how neural networks learn.',
    topics: ['Perceptrons', 'Backpropagation', 'Handwritten Digit Recognition'],
    link: 'http://neuralnetworksanddeeplearning.com/',
    linkLabel: 'Read Free Online (Official)',
  },
];

export default function AiBooksPage() {
  const [books, setBooks] = useState(fallbackBooks);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    api
      .get('/books')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setBooks(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = books.filter((b) => {
    const matchCat = selectedCategory === 'All' || b.category === selectedCategory;
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">AI Books Library</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Trusted, legal, and beginner-friendly books for Diploma AI students.
        </p>
      </div>

      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books or authors..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'gradient-brand text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((book) => (
          <div
            key={book.title}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3">
              <div className="h-32 rounded-xl gradient-brand p-4 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between">
                  <BookOpen className="w-5 h-5 opacity-90" />
                  <span className="px-2 py-0.5 rounded-md bg-white/20 text-[10px] font-semibold">
                    {book.difficulty}
                  </span>
                </div>
                <p className="font-bold text-sm line-clamp-2">{book.title}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {book.category}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  By {book.author}
                </p>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300">{book.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {book.topics?.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-lg text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={book.link}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 text-xs font-semibold transition-colors"
            >
              <span>{book.linkLabel || 'Open Official Link'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
