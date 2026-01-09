
import React from 'react';
import { Sun, CloudRain } from 'lucide-react';

const WeatherWidget: React.FC = () => {
  const forecast = [
    { day: 'S', temp: 17 },
    { day: 'M', temp: 18 },
    { day: 'T', temp: 19 },
    { day: 'W', temp: 20 },
    { day: 'T', temp: 21 },
    { day: 'F', temp: 22 },
    { day: 'S', temp: 23 },
  ];

  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <Sun className="text-yellow-400 mb-1" size={28} />
          <p className="text-white/40 text-[10px]">Tbilisi, Georgia</p>
        </div>
        <div className="text-right">
          <h2 className="text-white text-3xl font-light">25° <span className="text-white/30 text-lg">/ 17°</span></h2>
          <p className="text-white/40 text-[10px]">Today Temperature</p>
        </div>
      </div>

      <div className="flex justify-between items-end mt-8">
        {forecast.map((f, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span className={`text-[9px] font-bold ${i === 2 ? 'text-white' : 'text-white/30'}`}>{f.day}</span>
            <span className={`text-[11px] font-semibold ${i === 2 ? 'text-white' : 'text-white/30'}`}>{f.temp}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherWidget;
