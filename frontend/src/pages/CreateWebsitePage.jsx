import { useState } from 'react';
import { Globe, Copy, Check, Sparkles } from 'lucide-react';

const modules = [
  {
    id: 'what-is-web',
    title: '1. What is Website Development?',
    summary: 'Website development means building pages that people can open in a browser like Chrome.',
    steps: [
      'Frontend is what the user sees (buttons, text, colors).',
      'Backend is the brain behind the scenes (saving data, checking login).',
      'Database (like MongoDB) stores user accounts, quizzes, and notes safely.',
    ],
    prompt: 'Explain frontend vs backend to a beginner using a restaurant example.',
    code: `<!-- Simple Webpage Structure -->
<h1>Welcome to My Website</h1>
<p>This is my first webpage!</p>`,
    output: 'Displays a big heading "Welcome to My Website" and a paragraph below it.',
  },
  {
    id: 'html-css-js-react',
    title: '2. HTML, CSS, JavaScript & React',
    summary: 'Think of a website like a human body: HTML is the skeleton, CSS is the clothes, JavaScript is the muscles, and React helps build big apps fast.',
    steps: [
      'HTML creates headings, paragraphs, images, and links.',
      'CSS adds colors, fonts, spacing, and mobile responsiveness.',
      'JavaScript makes buttons clickable and fetches data.',
      'React lets you reuse UI pieces called Components.',
    ],
    prompt: 'Create a simple HTML + CSS card for a student profile with a blue button.',
    code: `<div style="padding:16px; border:1px solid #ddd; border-radius:12px;">
  <h2>Rahul Sharma</h2>
  <p>Diploma AI Student</p>
  <button style="background:#4f46e5; color:white; padding:8px 16px; border:none; border-radius:8px;">
    Say Hello
  </button>
</div>`,
    output: 'A clean white card with Rahul Sharma’s name and a purple-blue "Say Hello" button.',
  },
  {
    id: 'ai-prompts',
    title: '3. How to Write AI Prompts for Websites',
    summary: 'Good prompts give the AI clear instructions: who it is for, what sections you want, and what colors to use.',
    steps: [
      'Mention the website type (Portfolio, College, or Educational).',
      'List the exact sections (Navbar, Hero, About, Contact).',
      'Ask for simple, clean code with comments.',
    ],
    prompt:
      'Build a responsive student portfolio website using HTML and Tailwind CSS. Include a blue-purple header, an About Me section, 3 project cards, and a contact form. Keep the code simple for a beginner.',
    code: `// Example: Portfolio Hero Section in React
export default function Hero() {
  return (
    <section className="p-8 bg-indigo-600 text-white rounded-2xl">
      <h1 className="text-3xl font-bold">Hi, I am Priya!</h1>
      <p className="mt-2">Diploma AI Student &amp; Web Developer</p>
    </section>
  );
}`,
    output: 'Renders a rounded indigo banner introducing Priya.',
  },
  {
    id: 'connect-mern',
    title: '4. Connect Frontend, Backend & MongoDB',
    summary: 'Your React frontend talks to your Express backend using Axios, and Express talks to MongoDB using Mongoose.',
    steps: [
      'Start MongoDB and connect using mongoose.connect(MONGO_URI).',
      'Create an Express route like app.get("/api/tools", ...).',
      'Call axios.get("http://localhost:5000/api/tools") from React.',
    ],
    prompt: 'Show me a simple Express route that fetches all students from MongoDB.',
    code: `// Backend Express Route
app.get('/api/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});`,
    output: 'Returns a JSON list of all students stored in MongoDB.',
  },
  {
    id: 'deploy',
    title: '5. How to Deploy Your Website',
    summary: 'Deployment puts your website on the internet so anyone can open it with a link.',
    steps: [
      'Push your code to GitHub.',
      'Deploy the React frontend on Vercel or Netlify (free).',
      'Deploy the Node.js & Python backends on Render or Railway.',
      'Use MongoDB Atlas for a free cloud database.',
    ],
    prompt: 'Give me a step-by-step checklist to deploy a React + Node + MongoDB app for free.',
    code: `# Build React for production
cd frontend
npm run build`,
    output: 'Creates a "dist/" folder ready to upload to Vercel or Netlify.',
  },
];

export default function CreateWebsitePage() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const [copied, setCopied] = useState(false);

  const active = modules.find((m) => m.id === activeId) || modules[0];

  const copyCode = () => {
    navigator.clipboard.writeText(active.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Globe className="w-6 h-6 text-indigo-600" />
          CREATE WEBSITES WITH AI
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Step-by-step beginner guide to building Portfolio, College, and Educational websites using AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Module List */}
        <div className="space-y-2">
          {modules.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveId(m.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeId === m.id
                  ? 'gradient-brand text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>

        {/* Module Content */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
          <div>
            <h2 className="text-xl font-bold">{active.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{active.summary}</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold">Step-by-Step Explanation:</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {active.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900">
            <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Sample AI Prompt You Can Use:
            </p>
            <p className="text-sm text-slate-800 dark:text-slate-200 italic">"{active.prompt}"</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">Example Code:</h3>
              <button
                onClick={copyCode}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs overflow-x-auto">
              <code>{active.code}</code>
            </pre>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-300">
            <strong>Expected Output:</strong> {active.output}
          </div>
        </div>
      </div>
    </div>
  );
}
