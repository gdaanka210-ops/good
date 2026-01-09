import React from 'react';
import { TrendingUp, Users, DollarSign } from 'lucide-react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const data = [
  { name: 'Mon', pv: 2400 },
  { name: 'Tue', pv: 1398 },
  { name: 'Wed', pv: 9800 },
  { name: 'Thu', pv: 3908 },
  { name: 'Fri', pv: 4800 },
  { name: 'Sat', pv: 3800 },
  { name: 'Sun', pv: 4300 },
];

const AnalyticsMain: React.FC = () => {
  return (
    <div className="glass-dark rounded-[32px] p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-white text-lg font-semibold">Revenue Growth</h3>
          <p className="text-white/40 text-xs">Weekly Performance</p>
        </div>

        <div className="flex gap-2">
          <StatBadge icon={<TrendingUp size={14} />} value="+12.5%" color="text-green-400" />
          <StatBadge icon={<Users size={14} />} value="1.2k" color="text-blue-400" />
          <StatBadge icon={<DollarSign size={14} />} value="$45k" color="text-yellow-400" />
        </div>
      </div>

      {/* Chart (FIXED HEIGHT – no errors) */}
      <div className="w-full h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
              </linearGradient>
            </defs>

            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0,0,0,0.8)',
                borderRadius: '12px',
                border: 'none',
                color: '#fff',
              }}
            />

            <Area
              type="monotone"
              dataKey="pv"
              stroke="#8884d8"
              strokeWidth={3}
              fill="url(#colorPv)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const StatBadge: React.FC<{
  icon: React.ReactNode;
  value: string;
  color?: string;
}> = ({ icon, value, color = 'text-white' }) => (
  <div
    className={`flex items-center gap-1.5 px-3 py-1.5 glass-dark ${color} rounded-full border border-white/5 text-[11px] font-medium`}
  >
    {icon}
    {value}
  </div>
);

export default AnalyticsMain;
