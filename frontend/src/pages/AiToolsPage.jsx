import { useState, useEffect } from 'react';
import { Search, ExternalLink, CheckCircle2, Wrench } from 'lucide-react';
import api from '../services/api';

const categories = [
  'All',
  'AI Chatbots',
  'AI Image Generation',
  'AI Video Generation',
  'AI Coding Tools',
  'AI Writing Tools',
  'AI Presentation Tools',
  'AI Research Tools',
  'AI Voice Tools',
  'AI Productivity Tools',
];

const fallbackTools = [
  {
    name: 'ChatGPT',
    category: 'AI Chatbots',
    description: 'A friendly AI assistant that answers questions, writes code, and explains tough topics in simple words.',
    features: ['Text Q&A', 'Code generation', 'Study summaries'],
    howToUse: 'Sign up at chatgpt.com, type your question in simple English, and press Enter.',
    advantages: 'Fast answers, great for learning concepts and debugging.',
    pricing: 'Free tier + Paid Plus plan',
    officialUrl: 'https://chatgpt.com',
  },
  {
    name: 'Google Gemini',
    category: 'AI Chatbots',
    description: 'Google’s AI assistant that helps with coding, research, and understanding images or documents.',
    features: ['Multimodal input', 'Google integration', 'Coding help'],
    howToUse: 'Visit gemini.google.com with your Google account and start chatting.',
    advantages: 'Great for students, fast responses, and free tier available.',
    pricing: 'Free tier + Paid Advanced plan',
    officialUrl: 'https://gemini.google.com',
  },
  {
    name: 'Claude',
    category: 'AI Chatbots',
    description: 'An AI assistant known for clear, polite, and well-structured explanations.',
    features: ['Long document reading', 'Clean code writing', 'Simple explanations'],
    howToUse: 'Go to claude.ai, create an account, and paste your notes or code.',
    advantages: 'Very easy-to-read answers for beginners.',
    pricing: 'Free tier + Paid Pro plan',
    officialUrl: 'https://claude.ai',
  },
  {
    name: 'Microsoft Copilot',
    category: 'AI Productivity Tools',
    description: 'Microsoft’s AI helper for web search, Word, PowerPoint, and coding.',
    features: ['Web-connected answers', 'Image creation', 'Office help'],
    howToUse: 'Open copilot.microsoft.com and ask anything.',
    advantages: 'Free access to web search + AI.',
    pricing: 'Free tier + Paid Pro plan',
    officialUrl: 'https://copilot.microsoft.com',
  },
  {
    name: 'GitHub Copilot',
    category: 'AI Coding Tools',
    description: 'An AI coding partner inside VS Code that suggests code as you type.',
    features: ['Auto-complete code', 'Explain errors', 'Generate functions'],
    howToUse: 'Install the GitHub Copilot extension in VS Code and sign in.',
    advantages: 'Saves time and helps students learn syntax faster.',
    pricing: 'Free for verified students / Paid plans',
    officialUrl: 'https://github.com/features/copilot',
  },
  {
    name: 'Canva AI',
    category: 'AI Presentation Tools',
    description: 'Design posters, college presentations, and social media graphics using simple text prompts.',
    features: ['Magic Design', 'AI Image Generator', 'Presentation slides'],
    howToUse: 'Open canva.com, pick Presentation, and use Magic Design.',
    advantages: 'No design skills needed.',
    pricing: 'Free tier + Paid Pro plan',
    officialUrl: 'https://www.canva.com',
  },
  {
    name: 'Perplexity AI',
    category: 'AI Research Tools',
    description: 'An AI search engine that gives direct answers with real website sources.',
    features: ['Cited sources', 'Quick research', 'Follow-up questions'],
    howToUse: 'Visit perplexity.ai and type your research topic.',
    advantages: 'Shows where the information came from.',
    pricing: 'Free tier + Paid Pro plan',
    officialUrl: 'https://www.perplexity.ai',
  },
  {
    name: 'NotebookLM',
    category: 'AI Research Tools',
    description: 'Google’s AI notebook that reads your PDFs and notes to create study guides.',
    features: ['Upload PDFs', 'Audio overviews', 'Q&A from your notes'],
    howToUse: 'Go to notebooklm.google.com, upload your syllabus PDF, and ask questions.',
    advantages: 'Answers strictly from your uploaded study material.',
    pricing: 'Free',
    officialUrl: 'https://notebooklm.google.com',
  },
  {
    name: 'Grammarly',
    category: 'AI Writing Tools',
    description: 'Checks your English grammar, spelling, and sentence clarity.',
    features: ['Grammar check', 'Tone helper', 'Simple rewrites'],
    howToUse: 'Install the browser extension or use app.grammarly.com.',
    advantages: 'Helps Diploma students write clean English.',
    pricing: 'Free tier + Paid Premium',
    officialUrl: 'https://www.grammarly.com',
  },
  {
    name: 'ElevenLabs',
    category: 'AI Voice Tools',
    description: 'Turns written text into natural-sounding human speech.',
    features: ['Text-to-Speech', 'Multiple voices', 'Audio download'],
    howToUse: 'Paste your script on elevenlabs.io and click Generate.',
    advantages: 'Great for video projects and presentations.',
    pricing: 'Free tier + Paid plans',
    officialUrl: 'https://elevenlabs.io',
  },
  {
    name: 'DALL-E / Bing Image Creator',
    category: 'AI Image Generation',
    description: 'Creates custom images from simple English descriptions.',
    features: ['Text-to-Image', 'Art styles', 'Fast generation'],
    howToUse: 'Type what you want to see (e.g., "a cute robot studying") and generate.',
    advantages: 'Useful for project diagrams and slides.',
    pricing: 'Free tier available',
    officialUrl: 'https://www.bing.com/images/create',
  },
  {
    name: 'Runway',
    category: 'AI Video Generation',
    description: 'Generates and edits short videos using AI prompts.',
    features: ['Text-to-Video', 'Background removal', 'Video effects'],
    howToUse: 'Sign in at runwayml.com and try Gen-2 / Gen-3 tools.',
    advantages: 'Makes video creation easy for beginners.',
    pricing: 'Free trial credits + Paid plans',
    officialUrl: 'https://runwayml.com',
  },
];

export default function AiToolsPage() {
  const [tools, setTools] = useState(fallbackTools);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    api
      .get('/tools')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setTools(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = tools.filter((t) => {
    const matchCat = selectedCategory === 'All' || t.category === selectedCategory;
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">AI Tools Directory</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Explore useful AI tools explained in simple English with how-to-use steps.
        </p>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search AI tools..."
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

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tool) => (
          <div
            key={tool.name}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{tool.name}</h3>
                    <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      {tool.category}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  {tool.pricing}
                </span>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300">{tool.description}</p>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Main Features:
                </p>
                <ul className="space-y-1">
                  {tool.features?.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-1">
                <p>
                  <strong>How to use:</strong> {tool.howToUse}
                </p>
                <p>
                  <strong>Advantage:</strong> {tool.advantages}
                </p>
              </div>
            </div>

            <a
              href={tool.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl gradient-brand text-white text-xs font-semibold hover:opacity-95 transition-opacity"
            >
              <span>Visit Official Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
