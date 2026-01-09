
import React from 'react';
import { Mic } from 'lucide-react';

const VoiceAssistant: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col items-center justify-center gap-4 group">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 bg-blue-500/30 blur-2xl animate-pulse rounded-full" />
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center overflow-hidden">
           <div className="w-full h-full absolute inset-0 mix-blend-overlay opacity-50 bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />
           <div className="w-8 h-8 rounded-full border-2 border-white/30 animate-spin-slow" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Gemini AI</p>
        <p className="text-white text-sm font-medium">How can I help?</p>
      </div>
      <div className="flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-white/10 text-[10px] text-white/60">
        <Mic size={12} className="text-indigo-400" />
        Listening...
      </div>
    </div>
  );
};

export default VoiceAssistant;
