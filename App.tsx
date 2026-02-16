
import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <div className="space-y-24">
        <Skills />
        <Projects />
        <ChatInterface />
        
        {/* Call to Action Section */}
        <section className="container mx-auto px-6 py-24">
          <div className="relative overflow-hidden p-12 md:p-24 glass-morphism rounded-[3rem] text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 blur-[100px] -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600/20 blur-[100px] -ml-32 -mb-32"></div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">
              Let's build something <br />
              <span className="text-indigo-400">extraordinary</span> together.
            </h2>
            
            <p className="text-slate-400 text-xl max-w-xl mx-auto mb-12 relative z-10">
              I'm currently available for freelance projects and full-time opportunities.
            </p>
            
            <a 
              href="mailto:alex.sterling@example.com"
              className="relative z-10 inline-block px-12 py-5 bg-indigo-600 text-white font-bold text-lg rounded-2xl hover:bg-indigo-700 hover:-translate-y-1 transition shadow-2xl shadow-indigo-500/20"
            >
              Get In Touch
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default App;
