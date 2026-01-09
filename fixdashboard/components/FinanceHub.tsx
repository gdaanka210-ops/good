
import React from 'react';
import { Plus, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const FinanceHub: React.FC = () => {
  const data = [
    { name: 'Utilities', value: 52.1, color: '#3b82f6' },
    { name: 'Entertainment', value: 22.8, color: '#10b981' },
    { name: 'Subscriptions', value: 13.9, color: '#f59e0b' },
    { name: 'Other', value: 11.2, color: '#6366f1' },
  ];

  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-semibold">Finance Hub</h3>
        <SlidersHorizontal className="text-white/40 cursor-pointer" size={16} />
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Manage Cards */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h4 className="text-white/60 text-[11px] font-semibold">Manage Cards</h4>
            <Plus size={14} className="text-white/40 cursor-pointer" />
          </div>

          <div className="space-y-3">
             <div className="relative group cursor-pointer">
                <div className="h-16 w-full bg-[#10b981] rounded-xl p-3 flex flex-col justify-between overflow-hidden">
                   <div className="flex justify-between items-start">
                      <span className="text-white text-[9px] font-bold opacity-80">4535 **** 7712</span>
                      <span className="text-white italic font-bold text-[10px]">VISA</span>
                   </div>
                </div>
                <div className="absolute top-4 left-0 w-full h-16 glass-dark border border-white/10 rounded-xl p-3 flex flex-col justify-between translate-y-4 group-hover:translate-y-2 transition-transform shadow-2xl">
                   <div className="flex justify-between items-start">
                      <span className="text-white text-[9px] font-bold opacity-80">4241 **** 2241</span>
                      <span className="text-white italic font-bold text-[10px]">VISA</span>
                   </div>
                   <div className="flex justify-between items-end">
                      <span className="text-white text-[11px] font-bold">16,800.00 $</span>
                      <span className="text-white/40 text-[8px]">04/25</span>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Financial Report */}
        <div className="flex flex-col gap-4">
           <div className="flex justify-between items-center">
            <h4 className="text-white/60 text-[11px] font-semibold">Financial Report</h4>
            <div className="flex items-center gap-1 text-white/40 text-[10px] cursor-pointer">
               April <ChevronDown size={10} />
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="w-24 h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      innerRadius={30}
                      outerRadius={45}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="flex flex-col gap-1.5 flex-1">
                {data.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-[9px]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-white/40">{item.name}</span>
                    </div>
                    <span className="text-white font-bold">{item.value}%</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceHub;
