
import React from 'react';
import { Users, Plus } from 'lucide-react';

const TeamMembers: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
           <h3 className="text-white text-sm font-semibold">Team Online</h3>
           <p className="text-white/40 text-[10px]">Admin Access</p>
        </div>
        <Users className="text-blue-400" size={20} />
      </div>

      <div className="flex -space-x-3 mb-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] overflow-hidden relative group cursor-pointer">
            <img src={`https://picsum.photos/80/80?random=${i+50}`} alt="user" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-[#1a1a1a] rounded-full" />
          </div>
        ))}
        <div className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] glass flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
          <Plus size={16} />
        </div>
      </div>

      <p className="text-white/30 text-[10px]"><span className="text-white/60">Sarah</span> joined 2m ago</p>
    </div>
  );
};

export default TeamMembers;
