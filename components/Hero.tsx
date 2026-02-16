
import React from 'react';
import { PROFILE_DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="about" className="container mx-auto px-6 py-16 md:py-32 flex flex-col items-center text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 rounded-full"></div>
        <img 
          src="https://picsum.photos/seed/profile/400/400" 
          alt={PROFILE_DATA.name}
          className="relative w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-indigo-500/30 object-cover shadow-2xl"
        />
      </div>
      
      <h1 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">
        Hi, I'm <span className="text-indigo-400">{PROFILE_DATA.name}</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
        {PROFILE_DATA.tagline}
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a 
          href="#projects" 
          className="px-8 py-4 bg-slate-100 text-slate-950 font-bold rounded-xl hover:bg-white transition shadow-xl"
        >
          View My Work
        </a>
        <a 
          href="#chat" 
          className="px-8 py-4 bg-slate-800 border border-slate-700 font-bold rounded-xl hover:bg-slate-700 transition"
        >
          Chat with my AI
        </a>
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-left max-w-4xl">
        <div className="p-6 glass-morphism rounded-2xl">
          <div className="text-indigo-400 mb-4 text-3xl">🚀</div>
          <h3 className="font-bold text-lg mb-2">Performance First</h3>
          <p className="text-slate-400 text-sm">Optimizing for speed and reliability in every line of code I write.</p>
        </div>
        <div className="p-6 glass-morphism rounded-2xl">
          <div className="text-indigo-400 mb-4 text-3xl">🎨</div>
          <h3 className="font-bold text-lg mb-2">Modern Design</h3>
          <p className="text-slate-400 text-sm">Crafting intuitive and beautiful user interfaces that users love.</p>
        </div>
        <div className="p-6 glass-morphism rounded-2xl">
          <div className="text-indigo-400 mb-4 text-3xl">🤖</div>
          <h3 className="font-bold text-lg mb-2">AI Integration</h3>
          <p className="text-slate-400 text-sm">Leveraging LLMs to create smarter, more autonomous applications.</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
