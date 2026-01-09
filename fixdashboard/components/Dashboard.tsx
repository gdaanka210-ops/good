import React from 'react';
import Header from './Header';
import TasksSection from './TasksSection';
import SystemStatus from './SystemStatus';
import RecentTransactions from './RecentTransactions';
import AiAssistant from './AiAssistant';
import TeamMembers from './TeamMembers';
import AddWidget from './AddWidget';
import ActiveProjects from './ActiveProjects';
import MarketOverview from './MarketOverview';

const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 h-full glass rounded-[40px] p-8 md:p-10 flex flex-col gap-8 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/20">
      <Header />
      
      <div className="grid grid-cols-12 gap-6 flex-1 overflow-y-auto scrollbar-hide">
        {/* Left Column: Tasks + Small Row + Projects/Market */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8">
              <TasksSection />
            </div>
            <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
              <SystemStatus />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
             <AiAssistant />
             <TeamMembers />
             <AddWidget />
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-6">
              <ActiveProjects />
            </div>
            <div className="col-span-12 md:col-span-6">
              <MarketOverview />
            </div>
          </div>
        </div>

        {/* Right Column: Transactions */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;