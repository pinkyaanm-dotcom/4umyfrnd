import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Code2, Play, Copy, Check, Terminal, Loader2 } from 'lucide-react';
import { runPythonCode } from '../services/aiService';

const topicsData = [
  {
    id: 'python',
    name: 'Python',
    category: 'Language',
    definition: 'Python is a simple, beginner-friendly programming language that reads almost like English.',
    explanation: 'Python is the #1 language for Artificial Intelligence and Machine Learning because it is easy to write and has powerful libraries.',
    syntax: 'variable_name = value\nprint(variable_name)',
    code: `# Simple Python Program\nname = "Diploma AI Student"\nmarks = 92\nprint("Hello,", name)\nprint("Your AI score is:", marks)`,
    output: 'Hello, Diploma AI Student\nYour AI score is: 92',
    lineByLine: [
      'Line 1: A comment starting with # (Python ignores it).',
      'Line 2: Stores text "Diploma AI Student" in variable name.',
      'Line 3: Stores number 92 in variable marks.',
      'Line 4-5: print() shows the output on screen.',
    ],
    realLife: 'YouTube, Instagram, and ChatGPT backends use Python.',
    exercise: 'Create two variables a = 10 and b = 20, and print their sum.',
    examQuestion: 'Q: Why is Python popular for AI? Ans: Simple syntax, huge libraries (NumPy, Pandas, TensorFlow), and fast prototyping.',
  },
  {
    id: 'c',
    name: 'C Programming',
    category: 'Language',
    definition: 'C is a fast, foundational programming language used to build operating systems and embedded devices.',
    explanation: 'Learning C helps you understand how computer memory, loops, and functions work at a deep level.',
    syntax: '#include <stdio.h>\nint main() { return 0; }',
    code: `#include <stdio.h>\nint main() {\n    int a = 5, b = 3;\n    printf("Sum = %d", a + b);\n    return 0;\n}`,
    output: 'Sum = 8',
    lineByLine: [
      '#include <stdio.h>: Loads input/output functions like printf.',
      'int main(): Starting point of every C program.',
      'printf(): Prints the result on the screen.',
    ],
    realLife: 'Windows, Linux kernel, and microwave controllers use C.',
    exercise: 'Write a C program to print your college name.',
    examQuestion: 'Q: What is the use of #include <stdio.h>? Ans: It includes the Standard Input Output header file for printf and scanf.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Language',
    definition: 'Java is an object-oriented language known for "Write Once, Run Anywhere".',
    explanation: 'Java is widely used in Android apps, banking software, and large enterprise backends.',
    syntax: 'public class Main { public static void main(String[] args) {} }',
    code: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Welcome to Java!");\n  }\n}`,
    output: 'Welcome to Java!',
    lineByLine: [
      'public class Main: Defines a class named Main.',
      'main(): Entry point of the Java program.',
      'System.out.println(): Prints text and moves to a new line.',
    ],
    realLife: 'Android apps and banking systems use Java.',
    exercise: 'Print your name and branch using System.out.println.',
    examQuestion: 'Q: What is JVM? Ans: Java Virtual Machine, which runs Java bytecode on any OS.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Language',
    definition: 'HTML (HyperText Markup Language) is the skeleton of every webpage.',
    explanation: 'It uses tags like <h1>, <p>, and <a> to structure text, images, and links.',
    syntax: '<tagname>Content</tagname>',
    code: `<h1>4U MY FRND</h1>\n<p>Learning HTML is super easy!</p>`,
    output: 'Big heading "4U MY FRND" followed by a paragraph.',
    lineByLine: [
      '<h1>: Largest heading tag.',
      '<p>: Paragraph tag for normal text.',
    ],
    realLife: 'Every website on the internet uses HTML.',
    exercise: 'Create an <h2> heading with your favorite AI tool.',
    examQuestion: 'Q: What does HTML stand for? Ans: HyperText Markup Language.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Language',
    definition: 'CSS (Cascading Style Sheets) controls the colors, fonts, and layout of a webpage.',
    explanation: 'Without CSS, websites look like plain black-and-white documents.',
    syntax: 'selector { property: value; }',
    code: `h1 {\n  color: #4f46e5;\n  font-size: 28px;\n}`,
    output: 'Makes the <h1> heading indigo-purple and 28px big.',
    lineByLine: [
      'h1: Selects all <h1> elements.',
      'color: Changes text color.',
      'font-size: Changes text size.',
    ],
    realLife: 'Used to style every modern app and website.',
    exercise: 'Change the background color of a button to blue.',
    examQuestion: 'Q: What are the 3 types of CSS? Ans: Inline, Internal, and External CSS.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    definition: 'JavaScript makes websites interactive—like clicking buttons, validating forms, and calling APIs.',
    explanation: 'It runs directly inside your web browser and also on servers with Node.js.',
    syntax: 'let x = 10;\nconsole.log(x);',
    code: `let student = "Aarav";\nconsole.log("Hello " + student);`,
    output: 'Hello Aarav',
    lineByLine: [
      'let student = "Aarav": Creates a variable.',
      'console.log(): Prints output in the browser console.',
    ],
    realLife: 'Interactive maps, live chats, and React apps use JavaScript.',
    exercise: 'Write a function greet(name) that returns "Hi " + name.',
    examQuestion: 'Q: Difference between let and const? Ans: let can be reassigned; const cannot.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Language',
    definition: 'SQL (Structured Query Language) is used to store, search, and manage data in databases.',
    explanation: 'Whenever you log in or search for a product, SQL queries fetch data from tables.',
    syntax: 'SELECT column FROM table WHERE condition;',
    code: `SELECT name, marks\nFROM students\nWHERE marks > 80;`,
    output: 'Shows names and marks of all students scoring above 80.',
    lineByLine: [
      'SELECT: Picks which columns to show.',
      'FROM: Picks the table.',
      'WHERE: Filters the rows.',
    ],
    realLife: 'College student records, bank transactions, and e-commerce.',
    exercise: 'Write a SQL query to select all columns from a table named books.',
    examQuestion: 'Q: What is a Primary Key? Ans: A unique column that identifies each row in a table.',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'AI Subject',
    definition: 'AI means making computers smart enough to think, learn, and solve problems like humans.',
    explanation: 'Instead of following only fixed rules, AI systems can recognize speech, translate languages, and make decisions.',
    syntax: 'Input Data -> AI Model -> Smart Decision',
    code: `# Simple Rule-Based AI Example\ntemp = 35\nif temp > 30:\n    print("AI Suggestion: Turn on AC")\nelse:\n    print("AI Suggestion: Weather is pleasant")`,
    output: 'AI Suggestion: Turn on AC',
    lineByLine: [
      'Sets temperature to 35.',
      'Checks if temperature is above 30 and gives a smart suggestion.',
    ],
    realLife: 'Google Maps traffic prediction, Siri, and Face Unlock.',
    exercise: 'Modify the temperature to 22 and run it.',
    examQuestion: 'Q: What are the types of AI? Ans: Narrow AI (Weak AI), General AI (Strong AI), and Super AI.',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'AI Subject',
    definition: 'Machine Learning (ML) is a part of AI where computers learn patterns from data without being explicitly programmed.',
    explanation: 'You show the computer thousands of examples (like spam vs normal emails), and it learns to separate them.',
    syntax: 'model.fit(X_train, y_train)\npredictions = model.predict(X_test)',
    code: `# Simple Linear Pattern in Python\nhours_studied = [1, 2, 3, 4]\nmarks = [40, 50, 60, 70]\n# Pattern: marks = hours * 10 + 30\nprint("Predicted marks for 5 hours:", 5 * 10 + 30)`,
    output: 'Predicted marks for 5 hours: 80',
    lineByLine: [
      'Shows how ML finds a relationship between study hours and marks.',
    ],
    realLife: 'Netflix movie recommendations and spam email filters.',
    exercise: 'Predict marks for 6 hours of study using the same pattern.',
    examQuestion: 'Q: Name 3 types of Machine Learning. Ans: Supervised, Unsupervised, and Reinforcement Learning.',
  },
  {
    id: 'dl',
    name: 'Deep Learning',
    category: 'AI Subject',
    definition: 'Deep Learning is a special type of Machine Learning that uses multi-layered Neural Networks.',
    explanation: 'It is inspired by the human brain and is great at understanding images, voice, and text.',
    syntax: 'Input Layer -> Hidden Layers -> Output Layer',
    code: `print("Deep Learning uses many hidden layers to learn complex patterns!")`,
    output: 'Deep Learning uses many hidden layers to learn complex patterns!',
    lineByLine: ['Prints a summary of Deep Learning.'],
    realLife: 'Self-driving cars, ChatGPT, and medical X-ray analysis.',
    exercise: 'Ask MY FRND AI to explain CNN vs RNN in simple words.',
    examQuestion: 'Q: Difference between ML and DL? Ans: DL uses deep neural networks and needs more data/GPU power.',
  },
  {
    id: 'ds',
    name: 'Data Science',
    category: 'AI Subject',
    definition: 'Data Science is the art of collecting, cleaning, and analyzing data to find useful insights.',
    explanation: 'Before building any AI model, Data Scientists clean messy data and make charts.',
    syntax: 'import pandas as pd\ndf = pd.read_csv("data.csv")',
    code: `scores = [78, 85, 90, 95, 82]\navg = sum(scores) / len(scores)\nprint("Class Average:", avg)`,
    output: 'Class Average: 86.0',
    lineByLine: [
      'sum(scores) adds all numbers.',
      'len(scores) counts how many numbers there are.',
    ],
    realLife: 'Cricket match win-probability charts and sales forecasting.',
    exercise: 'Find the maximum score in the list using max(scores).',
    examQuestion: 'Q: What is Data Cleaning? Ans: Fixing missing, duplicate, or wrong values in a dataset.',
  },
  {
    id: 'nn',
    name: 'Neural Networks',
    category: 'AI Subject',
    definition: 'A Neural Network is a computer system modeled after neurons in the human brain.',
    explanation: 'Each neuron takes inputs, multiplies them by weights, and passes the result forward.',
    syntax: 'output = activation(weight * input + bias)',
    code: `x = 2.0\nweight = 0.5\nbias = 1.0\noutput = x * weight + bias\nprint("Neuron output:", output)`,
    output: 'Neuron output: 2.0',
    lineByLine: ['Calculates a single artificial neuron output.'],
    realLife: 'Handwriting recognition and voice assistants.',
    exercise: 'Change weight to 1.5 and see the new output.',
    examQuestion: 'Q: What is an Activation Function? Ans: A function (like ReLU or Sigmoid) that decides if a neuron should fire.',
  },
  {
    id: 'nlp',
    name: 'Natural Language Processing',
    category: 'AI Subject',
    definition: 'NLP helps computers read, understand, and generate human languages like English or Hindi.',
    explanation: 'NLP breaks sentences into words (tokens) and understands their meaning.',
    syntax: 'tokens = sentence.split()',
    code: `sentence = "AI is fun to learn"\ntokens = sentence.split()\nprint("Words:", tokens)\nprint("Word count:", len(tokens))`,
    output: "Words: ['AI', 'is', 'fun', 'to', 'learn']\nWord count: 5",
    lineByLine: ['split() breaks a sentence into a list of words.'],
    realLife: 'Google Translate, chatbots, and grammar checkers.',
    exercise: 'Try splitting your own sentence into words.',
    examQuestion: 'Q: What is Tokenization? Ans: Breaking text into smaller units like words or subwords.',
  },
  {
    id: 'cv',
    name: 'Computer Vision',
    category: 'AI Subject',
    definition: 'Computer Vision teaches computers how to "see" and understand images and videos.',
    explanation: 'To a computer, an image is just a grid of numbers (pixels).',
    syntax: 'image = cv2.imread("photo.jpg")',
    code: `# Representing a tiny 2x2 grayscale image\nimage = [[0, 255], [128, 64]]\nprint("Top-left pixel:", image[0][0])\nprint("Top-right pixel:", image[0][1])`,
    output: 'Top-left pixel: 0\nTop-right pixel: 255',
    lineByLine: ['0 means black, 255 means white in grayscale images.'],
    realLife: 'Face recognition, QR code scanners, and traffic cameras.',
    exercise: 'Print the bottom-right pixel value.',
    examQuestion: 'Q: What is a Pixel? Ans: The smallest dot of color in a digital image.',
  },
];

export default function CodingLabPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [selected, setSelected] = useState(topicsData[0]);
  const [pythonCode, setPythonCode] = useState(topicsData[0].code);
  const [runOutput, setRunOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialSearch) {
      const match = topicsData.find((t) =>
        t.name.toLowerCase().includes(initialSearch.toLowerCase())
      );
      if (match) {
        setSelected(match);
        setPythonCode(match.code);
        setRunOutput('');
      }
    }
  }, [initialSearch]);

  const handleSelect = (topic) => {
    setSelected(topic);
    setPythonCode(topic.code);
    setRunOutput('');
  };

  const handleRunPython = async () => {
    setRunning(true);
    setRunOutput('');
    try {
      const res = await runPythonCode(pythonCode);
      setRunOutput(res.output || res.error || 'No output.');
    } catch (err) {
      setRunOutput(
        err.response?.data?.error ||
          'Could not connect to Python runner on port 5001. Make sure ai-service is running.'
      );
    } finally {
      setRunning(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(selected.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const isPythonRunnable =
    selected.id === 'python' || selected.category === 'AI Subject';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Code2 className="w-6 h-6 text-indigo-600" />
          Coding Learning Lab
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Learn programming languages and AI subjects in simple English, with a live Python runner.
        </p>
      </div>

      {/* Topic Selector */}
      <div className="flex flex-wrap gap-2">
        {topicsData.map((t) => (
          <button
            key={t.id}
            onClick={() => handleSelect(t)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selected.id === t.id
                ? 'gradient-brand text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Explanation */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">{selected.name}</h2>
            <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              {selected.category}
            </span>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase text-slate-400">Simple Definition</h3>
            <p className="text-sm mt-1">{selected.definition}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase text-slate-400">Easy Explanation</h3>
            <p className="text-sm mt-1 text-slate-600 dark:text-slate-300">{selected.explanation}</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase text-slate-400">Basic Syntax</h3>
            <pre className="mt-1 p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs overflow-x-auto">
              <code>{selected.syntax}</code>
            </pre>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase text-slate-400">Line-by-Line Explanation</h3>
            <ul className="mt-1 list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {selected.lineByLine.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-xs">
            <strong>Real-Life Example:</strong> {selected.realLife}
          </div>

          <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-xs space-y-1">
            <p>
              <strong>Practice Exercise:</strong> {selected.exercise}
            </p>
            <p>
              <strong>Exam / Interview Q&amp;A:</strong> {selected.examQuestion}
            </p>
          </div>
        </div>

        {/* Right: Code & Live Python Runner */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm flex flex-col">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-indigo-500" />
              {isPythonRunnable ? 'Interactive Python Editor' : 'Example Code'}
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={copyCode}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              {isPythonRunnable && (
                <button
                  onClick={handleRunPython}
                  disabled={running}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold gradient-brand text-white hover:opacity-95 disabled:opacity-50"
                >
                  {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                  <span>Run Python</span>
                </button>
              )}
            </div>
          </div>

          {isPythonRunnable ? (
            <textarea
              value={pythonCode}
              onChange={(e) => setPythonCode(e.target.value)}
              rows={9}
              className="w-full p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs outline-none border border-slate-800 focus:border-indigo-500"
            />
          ) : (
            <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto">
              <code>{selected.code}</code>
            </pre>
          )}

          <div>
            <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">
              {runOutput ? 'Live Output' : 'Expected Output'}
            </h4>
            <pre className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono whitespace-pre-wrap">
              {runOutput || selected.output}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
