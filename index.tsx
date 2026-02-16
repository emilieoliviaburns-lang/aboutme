
import { GoogleGenAI } from "@google/genai";

// --- DATA ---
const PROFILE = {
  name: "Alex Sterling",
  role: "Senior Full-Stack Engineer",
  tagline: "Building digital experiences that blend performance with aesthetics.",
  bio: "I am a software architect with a passion for building scalable web applications. With over 8 years of experience, I specialize in the React ecosystem, cloud infrastructure, and AI-driven automation.",
  email: "alex.sterling@example.com",
  github: "github.com/alexsterling",
  linkedin: "linkedin.com/in/alexsterling",
  skills: [
    { name: "React / Next.js", category: "Frontend", level: 95 },
    { name: "TypeScript", category: "Frontend", level: 90 },
    { name: "Tailwind CSS", category: "Frontend", level: 98 },
    { name: "Node.js", category: "Backend", level: 85 },
    { name: "PostgreSQL", category: "Backend", level: 80 },
    { name: "Docker", category: "Tools", level: 70 }
  ],
  projects: [
    {
      title: "EcoTrack AI",
      desc: "AI-powered dashboard for real-time carbon monitoring.",
      tags: ["React", "Python"],
      image: "https://picsum.photos/seed/p1/800/600"
    },
    {
      title: "SynthUI",
      desc: "Custom glass-morphism component library.",
      tags: ["TS", "Tailwind"],
      image: "https://picsum.photos/seed/p2/800/600"
    },
    {
      title: "QuantFlow",
      desc: "Distributed workflow engine for financial data.",
      tags: ["Rust", "Node"],
      image: "https://picsum.photos/seed/p3/800/600"
    }
  ]
};

// --- STATE ---
let chatMessages = [
  { role: 'model', content: `Hi! I'm ${PROFILE.name}'s AI assistant. Ask me anything!` }
];

// --- GEMINI SERVICE ---
async function askAI(prompt: string) {
  try {
    const apiKey = (window as any).process.env.API_KEY;
    if (!apiKey) return "API Key not found. Please ensure the environment is configured correctly.";
    
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are the AI assistant for ${PROFILE.name}. Role: ${PROFILE.role}. Bio: ${PROFILE.bio}. Be professional and helpful.`
      }
    });
    return response.text || "I'm having trouble thinking right now.";
  } catch (e) {
    console.error(e);
    return "The assistant is currently unavailable.";
  }
}

// --- UI COMPONENTS ---
const Navbar = () => `
  <nav class="fixed top-0 left-0 right-0 z-50 glass-morphism py-4">
    <div class="container mx-auto px-6 flex justify-between items-center">
      <div class="text-xl font-bold gradient-text">${PROFILE.name}</div>
      <div class="hidden md:flex space-x-8 text-sm font-medium">
        <a href="#about" class="hover:text-indigo-400 transition">About</a>
        <a href="#projects" class="hover:text-indigo-400 transition">Projects</a>
        <a href="#chat" class="hover:text-indigo-400 transition">AI Chat</a>
      </div>
      <a href="mailto:${PROFILE.email}" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-full text-sm font-semibold transition shadow-lg shadow-indigo-500/20">Hire Me</a>
    </div>
  </nav>
`;

const Hero = () => `
  <section id="about" class="container mx-auto px-6 pt-32 pb-16 flex flex-col items-center text-center">
    <div class="relative mb-8">
      <div class="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 rounded-full"></div>
      <img src="https://picsum.photos/seed/profile/400/400" class="relative w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-indigo-500/30 object-cover shadow-2xl" />
    </div>
    <h1 class="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Hi, I'm <span class="text-indigo-400">${PROFILE.name}</span></h1>
    <p class="text-xl md:text-2xl text-slate-300 max-w-2xl mb-10 leading-relaxed">${PROFILE.tagline}</p>
    <div class="flex gap-4">
      <a href="#projects" class="px-8 py-4 bg-slate-100 text-slate-950 font-bold rounded-xl hover:bg-white transition shadow-xl">View Work</a>
      <a href="#chat" class="px-8 py-4 bg-slate-800 border border-slate-700 font-bold rounded-xl hover:bg-slate-700 transition">Chat AI</a>
    </div>
  </section>
`;

const Projects = () => `
  <section id="projects" class="container mx-auto px-6 py-24">
    <h2 class="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      ${PROFILE.projects.map(p => `
        <div class="glass-morphism rounded-3xl overflow-hidden group hover:border-indigo-500/50 transition duration-300">
          <img src="${p.image}" class="w-full aspect-video object-cover opacity-70 group-hover:opacity-100 transition" />
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2">${p.title}</h3>
            <p class="text-slate-400 text-sm mb-4">${p.desc}</p>
            <div class="flex gap-2">
              ${p.tags.map(t => `<span class="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-300">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  </section>
`;

const Chat = () => `
  <section id="chat" class="container mx-auto px-6 py-24 max-w-4xl">
    <div class="glass-morphism rounded-3xl overflow-hidden h-[600px] flex flex-col shadow-2xl">
      <div class="p-4 bg-slate-900/50 border-b border-white/10 flex items-center justify-between">
        <span class="font-bold text-sm">Nexus Assistant</span>
        <span class="text-[10px] text-emerald-400 font-mono">● ONLINE</span>
      </div>
      <div id="chat-window" class="flex-grow p-6 overflow-y-auto space-y-4 scrollbar-hide">
        ${chatMessages.map(m => `
          <div class="flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}">
            <div class="max-w-[80%] p-4 rounded-2xl text-sm ${m.role === 'user' ? 'bg-indigo-600' : 'bg-slate-800 border border-white/5'}">
              ${m.content}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="p-4 border-t border-white/10 flex gap-2">
        <input id="chat-input" type="text" placeholder="Ask about my work..." class="flex-grow bg-slate-900 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-indigo-500" />
        <button id="chat-send" class="bg-indigo-600 px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition">Send</button>
      </div>
    </div>
  </section>
`;

// --- RENDER ENGINE ---
function render() {
  const root = document.getElementById('root');
  if (!root) return;

  root.innerHTML = `
    ${Navbar()}
    <main>
      ${Hero()}
      ${Projects()}
      ${Chat()}
    </main>
    <footer class="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
      &copy; ${new Date().getFullYear()} ${PROFILE.name}. Built with HTML5 & Gemini.
    </footer>
  `;

  // Attach Event Listeners
  const sendBtn = document.getElementById('chat-send');
  const inputEl = document.getElementById('chat-input') as HTMLInputElement;
  const chatWindow = document.getElementById('chat-window');

  const handleSendMessage = async () => {
    const text = inputEl.value.trim();
    if (!text) return;

    chatMessages.push({ role: 'user', content: text });
    inputEl.value = '';
    render(); // Re-render to show user message

    const aiRes = await askAI(text);
    chatMessages.push({ role: 'model', content: aiRes });
    render();
    
    // Auto-scroll
    const updatedChatWindow = document.getElementById('chat-window');
    if (updatedChatWindow) updatedChatWindow.scrollTop = updatedChatWindow.scrollHeight;
  };

  sendBtn?.addEventListener('click', handleSendMessage);
  inputEl?.addEventListener('keydown', (e) => e.key === 'Enter' && handleSendMessage());
}

// Initial Render
render();
