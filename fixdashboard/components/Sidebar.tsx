import React from 'react';
import {
  LayoutGrid,
  Users,
  Settings,
  Package,
  LogOut,
  Sun,
  Moon,
  ListTodo
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Guest User';
  const photoURL = user?.photoURL || 'https://picsum.photos/100/100?random=1';
  const email = user?.email || 'No Account';

  const menuItems = [
    { id: 'dashboard', icon: <LayoutGrid size={20} />, label: 'Dashboard' },
    { id: 'tasks', icon: <ListTodo size={20} />, label: 'Tasks' },
    { id: 'users', icon: <Users size={20} />, label: 'Users' },
    { id: 'orders', icon: <Package size={20} />, label: 'Orders' }, // Placeholder
    { id: 'settings', icon: <Settings size={20} />, label: 'Settings' }, // Placeholder
  ];

  const handleLogout = async () => {
     await logout();
  };

  return (
   <aside
  className="
    w-[265px]
    h-[90vh]
    m-4
    shrink-0
    glass
    isolate
    overflow-hidden
    rounded-[36px]
    p-5
    flex
    flex-col
    justify-between
    border
    border-white/20
    transition-all
    duration-300
  "
>
      {/* Logo */}
      <div className="px-2 mb-8 mt-2">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
            <LayoutGrid size={22} />
          </div>
          <div className="min-w-0">
            <h1 className="text-white text-lg font-bold truncate">
              Glass Admin
            </h1>
            <p className="text-white/40 text-[10px] mt-1 font-medium truncate">
              v2.0 dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 flex flex-col gap-3">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                group flex items-center gap-4 px-5 py-4 rounded-2xl
                transition-all duration-300 font-medium text-sm w-full text-left
                ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/10'
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }
              `}
            >
              <span
                className={`shrink-0 ${
                  isActive
                    ? 'text-emerald-400'
                    : 'text-white/40 group-hover:text-white'
                }`}
              >
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Section: Theme Toggle + User */}
      <div className="mt-4 flex flex-col gap-3">
        
        {/* Theme Toggle */}
        <div 
          onClick={toggleTheme}
          className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors group"
        >
           <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme === 'true-black' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-orange-500/20 text-orange-400'}`}>
                 {theme === 'true-black' ? <Moon size={14} /> : <Sun size={14} />}
              </div>
              <span className="text-white/60 text-xs font-medium group-hover:text-white transition-colors">
                {theme === 'true-black' ? 'Dark Mode' : 'Light Mode'}
              </span>
           </div>
           
           <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${theme === 'true-black' ? 'bg-indigo-500' : 'bg-white/10'}`}>
              <div className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform duration-300 ${theme === 'true-black' ? 'translate-x-4' : 'translate-x-0'}`} />
           </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
            <img
              src={photoURL}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-white text-sm font-medium truncate">
              {displayName}
            </h4>
            <p className="text-white/40 text-xs truncate">{email}</p>
          </div>
          <LogOut size={18} className="text-white/30 hover:text-white" onClick={handleLogout} />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;