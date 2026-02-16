
import React from 'react';
import { PROFILE_DATA } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            {PROFILE_DATA.name}
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-indigo-400 transition">About</a>
            <a href="#skills" className="hover:text-indigo-400 transition">Skills</a>
            <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
            <a href="#chat" className="hover:text-indigo-400 transition">AI Chat</a>
          </div>
          <a 
            href={`mailto:${PROFILE_DATA.email}`}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-full text-sm font-semibold transition shadow-lg shadow-indigo-500/20"
          >
            Hire Me
          </a>
        </div>
      </nav>

      <main className="flex-grow pt-24 pb-12">
        {children}
      </main>

      <footer className="py-12 bg-slate-900 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-400 mb-4">&copy; {new Date().getFullYear()} {PROFILE_DATA.name}. Built with Gemini & React.</p>
          <div className="flex justify-center space-x-6 text-slate-500">
            <a href={`https://${PROFILE_DATA.github}`} className="hover:text-white transition">Github</a>
            <a href={`https://${PROFILE_DATA.linkedin}`} className="hover:text-white transition">LinkedIn</a>
            <a href={`https://${PROFILE_DATA.twitter}`} className="hover:text-white transition">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
