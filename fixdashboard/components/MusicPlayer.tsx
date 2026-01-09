
import React from 'react';
import { Shuffle, SkipBack, Play, SkipForward, Repeat, MoreHorizontal } from 'lucide-react';

const MusicPlayer: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shrink-0">
          <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop" alt="Album" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-white text-sm font-semibold truncate">Long Cool Woman</h3>
              <p className="text-white/40 text-[11px]">The Hollies</p>
            </div>
            <MoreHorizontal className="text-white/40" size={16} />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-[45%] bg-white rounded-full shadow-[0_0_10px_white]" />
        </div>
        <div className="flex justify-between text-[9px] text-white/30 font-medium">
          <span>0:21</span>
          <span>2:27</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Shuffle size={14} className="text-white/20 hover:text-white cursor-pointer" />
        <div className="flex items-center gap-6">
          <SkipBack size={20} className="text-white/60 hover:text-white cursor-pointer" />
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black cursor-pointer hover:scale-110 transition-transform">
            <Play fill="currentColor" size={18} />
          </div>
          <SkipForward size={20} className="text-white/60 hover:text-white cursor-pointer" />
        </div>
        <Repeat size={14} className="text-white/20 hover:text-white cursor-pointer" />
      </div>
    </div>
  );
};

export default MusicPlayer;
