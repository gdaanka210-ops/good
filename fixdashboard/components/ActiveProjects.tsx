
import React from 'react';
import { MoreHorizontal, Paperclip, MessageSquare } from 'lucide-react';

const ActiveProjects: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <span className="text-white font-bold text-xl">Q3</span>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-white text-sm font-semibold truncate">Marketing Campaign</h3>
              <p className="text-white/40 text-[11px]">Due: Oct 24, 2024</p>
            </div>
            <MoreHorizontal className="text-white/40 cursor-pointer hover:text-white" size={16} />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px] text-white/60 mb-1">
            <span>Progress</span>
            <span>75%</span>
        </div>
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-[75%] bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex -space-x-2">
            {[1,2].map(i => (
                 <img key={i} src={`https://picsum.photos/40/40?random=${i+80}`} className="w-6 h-6 rounded-full border border-[#1a1a1a]" alt="member" />
            ))}
             <div className="w-6 h-6 rounded-full border border-[#1a1a1a] bg-white/10 flex items-center justify-center text-[8px] text-white">+3</div>
        </div>

        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-white/40 hover:text-white cursor-pointer transition-colors">
                 <Paperclip size={14} />
                 <span className="text-[10px]">12</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/40 hover:text-white cursor-pointer transition-colors">
                 <MessageSquare size={14} />
                 <span className="text-[10px]">5</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveProjects;
