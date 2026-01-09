import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import UsersList from './components/UsersList';
import TasksModule from './components/TasksModule';
import Login from './components/Login';
import { useAuth } from './context/AuthContext';

const App: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black">
        <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-emerald-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black transition-colors duration-300">
      
      {/* Background Image - Hidden in True Black Mode via CSS */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 app-bg-image transition-opacity duration-300"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')`,
          filter: 'brightness(0.4) contrast(1.1)',
        }}
      />

      {/* Main Layout */}
      <div className="relative z-10 flex h-screen w-full p-6 gap-6 overflow-hidden">
        
        {/* Sidebar (Fixed Height, No Scroll) */}
        <Sidebar currentView={currentView} onNavigate={setCurrentView} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden rounded-3xl">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'users' && <UsersList />}
          {currentView === 'tasks' && <TasksModule />}
          {currentView !== 'dashboard' && currentView !== 'users' && currentView !== 'tasks' && (
             <div className="flex items-center justify-center h-full glass rounded-[40px]">
                <p className="text-white/40 font-mono">Module {currentView} under construction</p>
             </div>
          )}
        </main>

      </div>
    </div>
  );
};

export default App;