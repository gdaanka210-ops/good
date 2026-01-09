
import React from 'react';
import { Plus } from 'lucide-react';

const AddWidget: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6 border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-2 hover:border-white/20 transition-all cursor-pointer group">
      <div className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/30 group-hover:text-white group-hover:scale-110 transition-all">
        <Plus size={24} />
      </div>
      <span className="text-white/30 text-xs font-medium group-hover:text-white/60">Add Widget</span>
    </div>
  );
};

export default AddWidget;
