
import React from 'react';
import { Zap, Droplets, Thermometer } from 'lucide-react';

const LiveCamera: React.FC = () => {
  return (
    <div className="relative h-[300px] glass-dark rounded-[32px] overflow-hidden group">
      <img 
        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
        alt="Living Room Feed"
        className="w-full h-full object-cover opacity-80"
      />
      
      {/* Top Overlay Stats */}
      <div className="absolute top-5 left-5 right-5 flex justify-between items-start">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/80 backdrop-blur-md rounded-full">
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-white text-[10px] font-bold tracking-widest uppercase">Live</span>
        </div>

        <div className="flex gap-2">
          <StatBadge icon={<Zap size={14} />} value="340W" />
          <StatBadge icon={<Droplets size={14} />} value="60%" />
          <StatBadge icon={<Thermometer size={14} />} value="28°C" />
        </div>
      </div>

      {/* Bottom Room Selector */}
      <div className="absolute bottom-5 left-5 flex gap-2">
        <button className="px-5 py-2 bg-white text-black rounded-full text-xs font-semibold shadow-xl">Living Room</button>
        <button className="px-5 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white/80 rounded-full text-xs font-semibold transition-colors">Bedroom</button>
        <button className="px-5 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white/80 rounded-full text-xs font-semibold transition-colors">Child Room</button>
      </div>
    </div>
  );
};

const StatBadge: React.FC<{ icon: React.ReactNode, value: string }> = ({ icon, value }) => (
  <div className="flex items-center gap-1.5 px-3 py-1.5 glass-dark text-white/90 rounded-full border border-white/5 text-[11px] font-medium">
    {icon}
    {value}
  </div>
);

export default LiveCamera;
