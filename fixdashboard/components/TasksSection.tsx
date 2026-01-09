import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Calendar, ListTodo, Clock } from 'lucide-react';
import { collection, query, where, onSnapshot, orderBy, Timestamp } from 'firebase/firestore';
import { ref, onValue } from 'firebase/database';
import { firestore, db } from '../firebaseConfig';
import { useAuth } from '../context/AuthContext';

interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: {
    uid: string;
    name: string;
  };
  createdAt: Timestamp | null;
  status: 'assigned' | 'in_progress' | 'completed';
}

const TasksSection: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [userRoles, setUserRoles] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'in_progress' | 'completed'>('in_progress');

  // 1. Fetch User Roles Map to display accurate Job Role labels
  useEffect(() => {
    const usersRef = ref(db, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const roles: Record<string, string> = {};
        Object.values(data).forEach((u: any) => {
            roles[u.uid] = u.jobRole || 'Worker';
        });
        setUserRoles(roles);
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Fetch Tasks from Firestore (All tasks for user)
  useEffect(() => {
    if (!user) return;

    // Fetch all tasks assigned to the user to support client-side filtering
    const q = query(
      collection(firestore, 'tasks'),
      where('assignedTo.uid', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Task[];
      
      // Client-side sort by createdAt desc
      tasksData.sort((a, b) => {
          const tA = a.createdAt?.toMillis() || 0;
          const tB = b.createdAt?.toMillis() || 0;
          return tB - tA;
      });

      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, [user]);

  const formatDate = (timestamp: Timestamp | null) => {
    if (!timestamp) return 'No Date';
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(timestamp.toDate());
  };

  // Synthetic progress for display
  const getProgress = (status: string) => {
      if (status === 'completed') return 100;
      if (status === 'in_progress') return 50; 
      return 0;
  };

  // Filter tasks based on active tab
  const filteredTasks = tasks.filter(task => task.status === activeTab);

  return (
    <div className="h-[300px] glass-dark rounded-[32px] p-6 flex flex-col w-full relative overflow-hidden border border-white/10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 z-10 relative">
        <div className="flex items-center gap-3">
           {/* Header Icon: Brighter background and text for visibility against dark */}
           <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-300 border border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <ListTodo size={20} />
          </div>
          <div>
             <h3 className="text-white text-lg font-bold tracking-tight">My Tasks</h3>
             <p className="text-white/60 text-[11px] uppercase tracking-wider font-semibold">
                {activeTab === 'in_progress' ? 'Active & Running' : 'Completed History'}
             </p>
          </div>
        </div>

        {/* Tab Controls: Increased contrast, brighter accent */}
        <div className="flex bg-white/5 rounded-full p-1 border border-white/10 backdrop-blur-md relative">
            <button
                onClick={() => setActiveTab('in_progress')}
                className={`
                    px-5 py-2 rounded-full text-[12px] font-bold transition-all duration-300 ease-in-out relative z-10
                    ${activeTab === 'in_progress' 
                        ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)]' 
                        : 'text-white/60 hover:text-white bg-transparent hover:bg-white/5'
                    }
                `}
            >
                In Progress
            </button>
            <button
                onClick={() => setActiveTab('completed')}
                className={`
                    px-5 py-2 rounded-full text-[12px] font-bold transition-all duration-300 ease-in-out relative z-10
                    ${activeTab === 'completed' 
                        ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)]' 
                        : 'text-white/60 hover:text-white bg-transparent hover:bg-white/5'
                    }
                `}
            >
                Completed
            </button>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col gap-3 z-10 relative">
        {filteredTasks.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-white/40 text-xs gap-2">
                <CheckCircle2 size={24} className="opacity-50" />
                <p>No tasks {activeTab === 'in_progress' ? 'in progress' : 'completed'}</p>
            </div>
        )}
        
        {filteredTasks.map((task) => {
          const progress = getProgress(task.status);
          const jobRole = userRoles[task.assignedTo.uid] || 'User';

          return (
          <div key={task.id} className="group flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer shadow-sm">
            {/* Icon - Lighter colors for visibility */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 ${
                task.status === 'completed' 
                ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                : 'border-blue-400/30 bg-blue-400/10 text-blue-300'
            }`}>
                {task.status === 'completed' ? <CheckCircle2 size={14} /> : <Clock size={14} className="animate-pulse" />}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                     <h4 className={`text-sm font-semibold truncate transition-colors ${
                         task.status === 'completed' ? 'text-white/40 line-through' : 'text-white group-hover:text-blue-200'
                     }`}>
                        {task.title}
                     </h4>
                     <span className="text-[9px] px-2 py-0.5 rounded-md border font-semibold bg-white/10 text-white/70 border-white/10 truncate max-w-[80px]">
                        {jobRole}
                     </span>
                </div>
                
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-white/50 text-[11px]">
                        <Calendar size={11} />
                        <span>{formatDate(task.createdAt)}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                            <span className="text-[9px] text-white/50 font-mono font-medium">{progress}%</span>
                            {/* Progress Bar Track */}
                            <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                                {/* Progress Bar Fill: Brighter accent (400 instead of 500) */}
                                <div className={`h-full rounded-full ${task.status === 'completed' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]'}`} style={{ width: `${progress}%` }} />
                            </div>
                    </div>
                </div>
            </div>
          </div>
        )})}
      </div>
    </div>
  );
};

export default TasksSection;