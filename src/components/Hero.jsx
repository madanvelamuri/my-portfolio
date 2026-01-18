import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="relative flex flex-col items-center justify-center min-h-[90vh] px-4 overflow-hidden">
      
      {/* Background Gradient Blob */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center z-10"
      >
        <span className="inline-block py-1 px-3 mb-6 text-xs font-medium tracking-wide text-accent bg-accent/10 border border-accent/20 rounded-full">
          OPEN TO WORK
        </span>
        
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
          Crafting Digital <br /> Perfection.
        </h1>

        <p className="max-w-xl mx-auto text-lg text-secondary mb-10 leading-relaxed">
          I build accessible, pixel-perfect, secure, and performant web applications with a focus on user experience.
        </p>

        <div className="flex gap-4 justify-center">
            <a href="#work" className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">
              View Work
            </a>
            <a href="https://github.com" target="_blank" className="px-8 py-3 border border-white/20 text-white font-medium rounded-lg hover:bg-white/10 transition-colors">
              GitHub
            </a>
        </div>
      </motion.div>
    </section>
  );
}