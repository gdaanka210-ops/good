
import React from 'react';
import { Plus, SlidersHorizontal, ChevronDown, ArrowUpRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const CompanyFinance: React.FC = () => {
  const data = [
    { name: 'Payroll', value: 45, color: '#3b82f6' },
    { name: 'Marketing', value: 25, color: '#10b981' },
    { name: 'Infrastructure', value: 20, color: '#f59e0b' },
    { name: 'Ops', value: 10, color: '#6366f1' },
  ];

  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-semibold">Cash Flow</h3>
        <SlidersHorizontal className="text-white/40 cursor-pointer" size={16} />
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Corporate Cards */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h4 className="text-white/60 text-[11px] font-semibold">Corporate Cards</h4>
            <Plus size={14} className="text-white/40 cursor-pointer" />
          </div>

          <div className="space-y-3">
             <div className="relative group cursor-pointer">
                <div className="h-16 w-full bg-slate-800 rounded-xl p-3 flex flex-col justify-between overflow-hidden border border-white/10">
                   <div className="flex justify-between items-start">
                      <span className="text-white text-[9px] font-bold opacity-80">•••• 8832</span>
                      <span className="text-white italic font-bold text-[10px]">AMEX</span>
                   </div>
                   <div className="flex justify-between items-end">
                      <span className="text-white text-[11px] font-bold">$124k</span>
                   </div>
                </div>
                <div className="absolute top-4 left-0 w-full h-16 glass-dark bg-black border border-white/10 rounded-xl p-3 flex flex-col justify-between translate-y-4 group-hover:translate-y-2 transition-transform shadow-2xl">
                   <div className="flex justify-between items-start">
                      <span className="text-white text-[9px] font-bold opacity-80">•••• 1290</span>
                      <span className="text-white italic font-bold text-[10px]">VISA</span>
                   </div>
                   <div className="flex justify-between items-end">
                      <span className="text-white text-[11px] font-bold">$42k</span>
                      <span className="text-white/40 text-[8px]">EXP 09/28</span>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Expenses Chart */}
        <div className="flex flex-col gap-4">
           <div className="flex justify-between items-center">
            <h4 className="text-white/60 text-[11px] font-semibold">Total Expenses</h4>
            <div className="flex items-center gap-1 text-white/40 text-[10px] cursor-pointer">
               Q3 <ChevronDown size={10} />
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="w-24 h-24 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      innerRadius={30}
                      outerRadius={45}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <ArrowUpRight size={16} className="text-white/40" />
                </div>
             </div>
             <div className="flex flex-col gap-1.5 flex-1">
                {data.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-[9px]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-white/40">{item.name}</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyFinance;
