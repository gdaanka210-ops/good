import React from 'react';
import { FileText, CheckCircle2, Clock, AlertCircle, ArrowRight } from 'lucide-react';

const RecentTransactions: React.FC = () => {
  const tasks = [
    { name: 'Acme Corp Review', status: 'Completed', date: 'Today, 10:23 AM', type: 'Contract' },
    { name: 'Global Tech Sync', status: 'In Progress', date: 'Yesterday', type: 'Meeting' },
    { name: 'Server Cost Analysis', status: 'In Progress', date: 'Oct 20', type: 'Finance' },
    { name: 'Design Studio Assets', status: 'In Progress', date: 'Oct 15', type: 'Design' },
    { name: 'Stripe Integration', status: 'Completed', date: 'Oct 12', type: 'Dev' },
    { name: 'User Dashboard', status: 'In Progress', date: 'Oct 10', type: 'Dev' },
    { name: 'Database Optimization', status: 'In Progress', date: 'Oct 08', type: 'Infra' },
  ];

  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex-1 flex flex-col min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white font-semibold">Tasks <span className="text-white/30 text-xs font-normal ml-1">(42)</span></h3>
        <button className="text-[11px] text-white/40 hover:text-white transition-colors flex items-center gap-1">
          View All <ArrowRight size={12} />
        </button>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto scrollbar-hide pr-2">
        {tasks.map((task, i) => (
          <div key={i} className="flex items-center gap-4 group cursor-pointer p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
              task.status === 'Completed' 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
            }`}>
              {task.status === 'Completed' ? <CheckCircle2 size={18} /> : <Clock size={18} />}
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className={`text-sm font-medium truncate transition-colors ${task.status === 'Completed' ? 'text-white/40 line-through' : 'text-white'}`}>
                {task.name}
              </h4>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-white/30 text-[10px] whitespace-nowrap">{task.date}</span>
                <span className="w-1 h-1 rounded-full bg-white/10" />
                <span className="text-white/30 text-[10px] truncate">{task.type}</span>
              </div>
            </div>
            
            <div className="text-right shrink-0">
                <div className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  task.status === 'Completed'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10'
                    : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/10'
                }`}>
                  {task.status}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;