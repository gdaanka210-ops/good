import React, { useEffect, useState } from 'react';
import { firestore, db } from '../firebaseConfig';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, Timestamp, updateDoc, doc } from 'firebase/firestore';
import { ref, onValue, get } from 'firebase/database';
import { CheckSquare, Plus, Calendar, User, Clock, X, Play, Square, Timer, CheckCircle2, ShieldAlert } from 'lucide-react';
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
  acceptedAt?: Timestamp | null;
  endedAt?: Timestamp | null;
}

interface UserData {
  uid: string;
  name: string;
  email: string;
  role: string;
  jobRole?: string;
}

// Helper function to format duration milliseconds to HH:MM:SS
const formatDuration = (ms: number) => {
  if (ms < 0) ms = 0;
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)));
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

// --- Sub-Component: Live Timer ---
const TaskTimer: React.FC<{ startTime: Timestamp }> = ({ startTime }) => {
  const [duration, setDuration] = useState('00:00:00');

  useEffect(() => {
    if (!startTime) return;
    const start = startTime.toDate().getTime();

    const update = () => {
      setDuration(formatDuration(Date.now() - start));
    };

    update(); // Initial call
    const interval = setInterval(update, 1000); // Tick every second

    return () => clearInterval(interval);
  }, [startTime]);

  return (
    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <Timer size={14} className="text-emerald-400 animate-pulse" />
      <span className="font-mono text-emerald-400 font-bold text-xs tracking-widest">{duration}</span>
    </div>
  );
};

// --- Sub-Component: Task Card ---
const TaskCard: React.FC<{ task: Task; currentUserUid: string | undefined; assigneeJobRole: string }> = ({ task, currentUserUid, assigneeJobRole }) => {
  const isAssignedUser = currentUserUid === task.assignedTo.uid;
  const [actionLoading, setActionLoading] = useState(false);

  // Status: Pending (Assigned) -> Accepted (In Progress)
  const handleAccept = async () => {
    if (!isAssignedUser) return;
    setActionLoading(true);
    try {
      const taskRef = doc(firestore, 'tasks', task.id);
      await updateDoc(taskRef, {
        status: 'in_progress',
        acceptedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error accepting task:", error);
    } finally {
      setActionLoading(false);
    }
  };

  // Status: Accepted (In Progress) -> Completed
  const handleEnd = async () => {
    if (!isAssignedUser) return;
    setActionLoading(true);
    try {
      const taskRef = doc(firestore, 'tasks', task.id);
      await updateDoc(taskRef, {
        status: 'completed',
        endedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error ending task:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = () => {
    switch (task.status) {
      case 'in_progress':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
             <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
             In Progress
          </span>
        );
      case 'completed':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
             <CheckCircle2 size={10} />
             Completed
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-[10px] font-bold uppercase tracking-wider">
             Pending
          </span>
        );
    }
  };

  const getFinalDuration = () => {
    if (task.acceptedAt && task.endedAt) {
      const start = task.acceptedAt.toDate().getTime();
      const end = task.endedAt.toDate().getTime();
      return formatDuration(end - start);
    }
    return "--:--:--";
  };

  const calculateProgress = () => {
      if (task.status === 'completed') return 100;
      if (task.status === 'in_progress') return 50;
      return 0;
  };
  const progress = calculateProgress();

  return (
    <div className={`
      relative p-6 rounded-[28px] border transition-all flex flex-col gap-4 group
      ${task.status === 'completed' ? 'glass border-white/5 opacity-70 hover:opacity-100' : 'glass-dark border-white/10 hover:border-white/20'}
    `}>
      {/* Top Row: Title & Status */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex flex-col gap-2 flex-1">
           {getStatusBadge()}
           <h3 className={`text-white font-semibold text-lg line-clamp-1 ${task.status === 'completed' ? 'line-through text-white/50' : ''}`}>
             {task.title}
           </h3>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 border border-white/5 shrink-0">
          <Clock size={14} />
        </div>
      </div>

      {/* Description */}
      <p className="text-white/60 text-sm line-clamp-3 min-h-[40px]">
        {task.description || "No description provided."}
      </p>

      {/* Dynamic Content Area: Timers & Buttons */}
      <div className="py-2 min-h-[40px] flex items-center">
         {task.status === 'in_progress' && task.acceptedAt && (
             <TaskTimer startTime={task.acceptedAt} />
         )}
         
         {task.status === 'completed' && (
             <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                <Clock size={14} className="text-white/40" />
                <span className="font-mono text-white/60 font-bold text-xs tracking-widest">{getFinalDuration()}</span>
             </div>
         )}
      </div>
      
      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-2">
         <div 
            className={`h-full rounded-full transition-all duration-500 ${task.status === 'completed' ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
            style={{ width: `${progress}%` }} 
         />
      </div>

      {/* Footer: User & Actions */}
      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold border border-white/10 shadow-lg">
            {task.assignedTo?.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div className="flex flex-col">
            <span className="text-white/40 text-[10px] uppercase tracking-wider">Assigned to</span>
            <div className="flex items-center gap-2">
                <span className="text-white text-xs font-medium truncate max-w-[80px]">{task.assignedTo?.name}</span>
                <span className="text-[9px] text-white/30 font-mono">{progress}%</span>
            </div>
          </div>
        </div>

        {/* Action Buttons - Only visible to assigned user */}
        <div className="flex items-center gap-2">
           {task.status === 'assigned' && isAssignedUser && (
               <button 
                  onClick={handleAccept}
                  disabled={actionLoading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-colors shadow-lg shadow-emerald-500/20 disabled:opacity-50"
               >
                   <Play size={12} fill="currentColor" />
                   Accept
               </button>
           )}

           {task.status === 'in_progress' && isAssignedUser && (
               <button 
                  onClick={handleEnd}
                  disabled={actionLoading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500 hover:bg-red-400 text-white text-xs font-bold transition-colors shadow-lg shadow-red-500/20 disabled:opacity-50"
               >
                   <Square size={12} fill="currentColor" />
                   End
               </button>
           )}

           {/* Read-only date if no actions available */}
           {((task.status === 'assigned' && !isAssignedUser) || (task.status === 'completed')) && (
               <div className="flex items-center gap-1.5 text-white/30 text-[10px] bg-white/5 px-2 py-1 rounded-full border border-white/5">
                   <Calendar size={10} />
                   {task.createdAt ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(task.createdAt.toDate()) : 'Now'}
               </div>
           )}
        </div>
      </div>
       
       {/* Job Role Label */}
       <div className="absolute top-6 right-6 opacity-30 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] font-bold uppercase tracking-wider text-white border border-white/20 px-2 py-0.5 rounded-full">
            {assigneeJobRole}
          </span>
       </div>
    </div>
  );
};


// --- Main Module ---
const TasksModule: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<UserData[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedUid, setAssignedUid] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // 1. Fetch User Role (Realtime)
  useEffect(() => {
    if (!user) return;
    const roleRef = ref(db, `users/${user.uid}/role`);
    const unsubscribe = onValue(roleRef, (snapshot) => {
        if (snapshot.exists()) {
            setUserRole(snapshot.val());
        } else {
            setUserRole('Worker');
        }
    });
    return () => unsubscribe();
  }, [user]);

  // 2. Fetch Users for Dropdown (Realtime DB)
  useEffect(() => {
    const usersRef = ref(db, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const usersArray = Object.values(data) as UserData[];
        setUsers(usersArray);
        if (usersArray.length > 0) {
            setAssignedUid(usersArray[0].uid);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // 3. Fetch Tasks (Firestore)
  useEffect(() => {
    const q = query(collection(firestore, 'tasks'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Task[];
      setTasks(tasksData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !assignedUid) return;

    setSubmitting(true);
    const assignedUser = users.find(u => u.uid === assignedUid);

    try {
      await addDoc(collection(firestore, 'tasks'), {
        title,
        description,
        assignedTo: {
          uid: assignedUid,
          name: assignedUser ? assignedUser.name : 'Unknown',
        },
        createdAt: serverTimestamp(),
        status: 'assigned', // Initial status (Pending)
        acceptedAt: null,
        endedAt: null,
      });
      setIsModalOpen(false);
      setTitle('');
      setDescription('');
      if (users.length > 0) setAssignedUid(users[0].uid);
    } catch (error) {
      console.error("Error creating task:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // 4. Filter Tasks based on Role
  const displayedTasks = tasks.filter(task => {
    if (userRole === 'Admin') return true; // Admin sees all
    return task.assignedTo.uid === user?.uid; // Worker sees only their own
  });

  return (
    <div className="flex-1 h-full glass rounded-[40px] p-8 md:p-10 flex flex-col gap-8 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/20 relative">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-400 border border-pink-500/30">
                <CheckSquare size={24} />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-white">Project Tasks</h1>
                <p className="text-white/40 text-sm">
                    {userRole === 'Admin' ? 'Admin View: All Tasks' : 'Worker View: My Tasks'}
                </p>
            </div>
        </div>
        
        {/* Only Admin can add tasks */}
        {userRole === 'Admin' && (
            <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-black font-bold text-sm hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
            >
                <Plus size={18} />
                New Task
            </button>
        )}
      </div>

      {/* Task Grid */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
         {loading ? (
             <div className="flex items-center justify-center h-40">
                 <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-pink-500 animate-spin" />
             </div>
         ) : displayedTasks.length === 0 ? (
             <div className="flex flex-col items-center justify-center h-64 text-white/30 gap-4">
                 <div className="w-16 h-16 rounded-full glass flex items-center justify-center">
                    <CheckSquare size={32} />
                 </div>
                 <p>
                    {userRole === 'Admin' 
                        ? 'No tasks created yet.' 
                        : 'No tasks assigned to you.'}
                 </p>
             </div>
         ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
                {displayedTasks.map((task) => {
                    const assignedUser = users.find(u => u.uid === task.assignedTo.uid);
                    const jobRole = assignedUser?.jobRole || 'No role assigned';
                    return (
                        <TaskCard 
                            key={task.id} 
                            task={task} 
                            currentUserUid={user?.uid} 
                            assigneeJobRole={jobRole}
                        />
                    );
                })}
             </div>
         )}
      </div>

      {/* Modal - Only accessible if Admin */}
      {isModalOpen && userRole === 'Admin' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-md glass p-8 rounded-[32px] border border-white/20 shadow-2xl relative animate-in fade-in zoom-in duration-200">
                <button 
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-white mb-1">New Task</h2>
                    <p className="text-white/40 text-sm">Assign a new task to a worker</p>
                </div>

                <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
                    <div className="space-y-1.5">
                        <label className="text-white/60 text-[10px] font-bold uppercase tracking-wider ml-1">Task Title</label>
                        <input 
                            type="text" 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl px-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 transition-all text-sm"
                            placeholder="e.g. Server Maintenance"
                            autoFocus
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-white/60 text-[10px] font-bold uppercase tracking-wider ml-1">Description</label>
                        <textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 transition-all text-sm resize-none"
                            placeholder="Add details about the task..."
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-white/60 text-[10px] font-bold uppercase tracking-wider ml-1">Assign To (Worker)</label>
                        <div className="relative">
                            <select 
                                value={assignedUid}
                                onChange={(e) => setAssignedUid(e.target.value)}
                                className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl px-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 transition-all text-sm cursor-pointer"
                                required
                            >
                                <option value="" disabled className="text-black">Select a worker</option>
                                {users.map(u => (
                                    <option key={u.uid} value={u.uid} className="text-black bg-white">
                                        {u.name} ({u.jobRole || u.role || 'Worker'})
                                    </option>
                                ))}
                            </select>
                            <User className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={16} />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={submitting}
                        className="w-full h-12 bg-white text-black rounded-2xl font-bold text-sm hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-2 shadow-xl disabled:opacity-50"
                    >
                        {submitting ? 'Creating...' : 'Assign Task'}
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default TasksModule;