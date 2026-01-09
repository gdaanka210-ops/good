
import React from 'react';
import { ShieldCheck, Plus } from 'lucide-react';

const BiometricCard: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
           <h3 className="text-white text-sm font-semibold">Biometric access</h3>
           <p className="text-white/40 text-[10px]">Security</p>
        </div>
        <ShieldCheck className="text-green-500" size={20} />
      </div>

      <div className="flex -space-x-3 mb-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] overflow-hidden">
            <img src={`https://picsum.photos/80/80?random=${i+20}`} alt="user" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] glass flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
          <Plus size={16} />
        </div>
      </div>

      <p className="text-white/30 text-[10px]">Last login at <span className="text-white/60">8:02 AM</span></p>
    </div>
  );
};

export default BiometricCard;
