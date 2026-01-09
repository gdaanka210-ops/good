
import React from 'react';
import { Globe, TrendingUp } from 'lucide-react';

const MarketOverview: React.FC = () => {
  const regions = [
    { code: 'US', name: 'USA', growth: '+12%', val: 'high' },
    { code: 'EU', name: 'Europe', growth: '+8%', val: 'mid' },
    { code: 'AS', name: 'Asia', growth: '+24%', val: 'high' },
    { code: 'SA', name: 'LatAm', growth: '-2%', val: 'low' },
  ];

  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 bg-gradient-to-br from-blue-900/40 to-slate-900/40 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <Globe className="text-blue-400 mb-1" size={28} />
          <p className="text-white/40 text-[10px]">Global Markets</p>
        </div>
        <div className="text-right">
          <h2 className="text-white text-3xl font-light">Active</h2>
          <p className="text-white/40 text-[10px]">Market Status</p>
        </div>
      </div>

      <div className="flex justify-between items-end mt-6 gap-2">
        {regions.map((r, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1">
            <div className="relative w-full h-16 bg-white/5 rounded-xl flex items-end justify-center pb-2 overflow-hidden">
                <div className={`w-1.5 rounded-t-full ${r.val === 'high' ? 'bg-green-500 h-[80%]' : r.val === 'mid' ? 'bg-yellow-500 h-[50%]' : 'bg-red-500 h-[30%]'}`} />
            </div>
            <span className="text-[10px] font-bold text-white/60">{r.code}</span>
            <span className={`text-[9px] ${r.growth.includes('+') ? 'text-green-400' : 'text-red-400'}`}>{r.growth}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;
