
import React from 'react';
import { Power, Plus } from 'lucide-react';

const SmartControls: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Smart TV */}
      <div className="glass-dark rounded-[32px] p-5 border border-white/10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-white text-sm font-semibold">Smart TV</h3>
            <p className="text-white/40 text-[11px]">Living Room</p>
          </div>
          <div className="w-10 h-5 bg-white/20 rounded-full relative cursor-pointer">
             <div className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <AppIcon color="bg-red-600" label="N" />
          <AppIcon color="bg-green-700" label="X" />
          <AppIcon color="bg-gradient-to-tr from-pink-500 to-orange-400" label="A" />
          <AppIcon color="bg-blue-600" label="S" />
          <AppIcon color="bg-green-500" label="V" />
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
            <Plus size={14} />
          </div>
        </div>
      </div>

      {/* Ambient Light */}
      <div className="glass-dark rounded-[32px] p-5 border border-white/10 relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-white text-sm font-semibold">Ambient Light</h3>
          <p className="text-white/40 text-[11px] mb-8">Living Room</p>
          
          <div className="w-32 h-6 glass rounded-full relative p-1 flex items-center">
            <div className="h-full w-2/3 bg-white/20 rounded-full flex items-center justify-end pr-1">
               <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_white]" />
            </div>
          </div>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1542728928-1413d1894ed1?q=80&w=400&auto=format&fit=crop" 
          alt="Lamp" 
          className="absolute right-[-20px] bottom-[-20px] w-32 h-32 object-contain opacity-60 group-hover:scale-110 transition-transform duration-500"
        />
      </div>
    </div>
  );
};

const AppIcon: React.FC<{ color: string, label: string }> = ({ color, label }) => (
  <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center text-white text-[10px] font-bold cursor-pointer hover:scale-110 transition-transform`}>
    {label}
  </div>
);

export default SmartControls;
