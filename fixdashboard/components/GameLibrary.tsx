
import React from 'react';
import { Clock } from 'lucide-react';

const GameLibrary: React.FC = () => {
  const games = [
    { name: 'God of War', playtime: '124 hrs Played', img: 'https://picsum.photos/100/100?random=11' },
    { name: 'RDR 2', playtime: '97 hrs Played', img: 'https://picsum.photos/100/100?random=12' },
    { name: 'Spider-Man', playtime: '63 hrs Played', img: 'https://picsum.photos/100/100?random=13' },
    { name: 'FC 25', playtime: 'Active session', img: 'https://picsum.photos/100/100?random=14' },
  ];

  return (
    <div className="glass-dark rounded-[32px] p-6 border border-white/10 flex-1 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white font-semibold">Game Library <span className="text-white/30 text-xs font-normal ml-1">(151)</span></h3>
        <button className="text-[11px] text-white/40 hover:text-white transition-colors">View All</button>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto scrollbar-hide">
        {games.map((game, i) => (
          <div key={i} className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0">
              <img src={game.img} alt={game.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex-1">
              <h4 className="text-white text-sm font-medium">{game.name}</h4>
              <div className="flex items-center gap-1.5 text-white/30 text-[10px]">
                <Clock size={10} />
                <span>{game.playtime}</span>
              </div>
            </div>
            <button className="px-4 py-1.5 rounded-full bg-blue-600/80 hover:bg-blue-600 text-white text-[10px] font-bold shadow-lg transition-all">Play</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameLibrary;
