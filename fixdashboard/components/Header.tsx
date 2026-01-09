import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const { user } = useAuth();
  
  // Priority: displayName -> email username -> Guest User
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Guest User';
  const photoURL = user?.photoURL || 'https://picsum.photos/100/100?random=1';

  return (
    <div className="flex items-center justify-between">
      <div className="relative w-1/3">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40" size={20} />
        <input 
          type="text" 
          placeholder="Search anything"
          className="w-full h-12 bg-white/5 border border-white/10 rounded-full pl-14 pr-6 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="relative p-2.5 rounded-full bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
          <Bell className="text-white/60" size={20} />
          <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white border-2 border-[#1a1a1a]">24</span>
        </div>

        <div className="flex items-center gap-3 glass-dark p-1 pr-4 rounded-full border border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
            <img src={photoURL} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <span className="text-white font-medium text-sm">{displayName}</span>
          <ChevronDown className="text-white/40" size={16} />
        </div>
      </div>
    </div>
  );
};

export default Header;