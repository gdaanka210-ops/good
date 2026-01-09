
import React from 'react';
import { Server, Activity, Globe, Wifi } from 'lucide-react';

const SystemStatus: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Server Health */}
      <div className="glass-dark rounded-[32px] p-5 border border-white/10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-white text-sm font-semibold">System Health</h3>
            <p className="text-white/40 text-[11px]">US-East-1</p>
          </div>
          <div className="flex items-center gap-1.5">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             <span className="text-green-500 text-[10px] font-bold">99.9%</span>
          </div>
        </div>
        
        <div className="space-y-3">
            <ProgressBar label="CPU Usage" percent={45} color="bg-blue-500" />
            <ProgressBar label="Memory" percent={72} color="bg-purple-500" />
        </div>
      </div>

      {/* Network Traffic */}
      <div className="glass-dark rounded-[32px] p-5 border border-white/10 relative overflow-hidden group">
         <div className="flex justify-between items-start mb-2 relative z-10">
          <div>
            <h3 className="text-white text-sm font-semibold">Network Traffic</h3>
            <p className="text-white/40 text-[11px]">Live Inbound</p>
          </div>
          <Globe className="text-white/20" size={16} />
        </div>

        <div className="relative z-10 flex items-center gap-4 mt-2">
            <h2 className="text-2xl text-white font-light">4.2 <span className="text-sm text-white/40">GB/s</span></h2>
            <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                    <div key={i} className={`w-1 bg-white/40 rounded-full animate-bounce`} style={{ height: `${Math.random() * 20 + 10}px`, animationDelay: `${i * 0.1}s` }} />
                ))}
            </div>
        </div>
        
        {/* Abstract Background graphic */}
        <Wifi className="absolute -right-4 -bottom-4 text-white/5" size={100} />
      </div>
    </div>
  );
};

const ProgressBar: React.FC<{ label: string, percent: number, color: string }> = ({ label, percent, color }) => (
    <div>
        <div className="flex justify-between text-[10px] text-white/60 mb-1">
            <span>{label}</span>
            <span>{percent}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className={`h-full ${color} rounded-full`} style={{ width: `${percent}%` }} />
        </div>
    </div>
);

export default SystemStatus;
