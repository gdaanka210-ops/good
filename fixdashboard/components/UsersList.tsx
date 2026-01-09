import React, { useEffect, useState } from 'react';
import { db } from '../firebaseConfig';
import { ref, onValue, update } from 'firebase/database';
import { Users as UsersIcon, Shield, Clock, Briefcase, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Presence {
    state: 'online' | 'offline';
    lastSeen: number;
    loginAt: number;
    reason: string;
}

interface UserData {
  uid: string;
  name: string;
  email: string;
  role: string;
  jobRole?: string;
  lastLoginAt: number;
  presence?: Presence;
}

const UsersList: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);

  useEffect(() => {
    const usersRef = ref(db, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const usersArray = Object.values(data) as UserData[];
        // Sort by presence state (online first) then last login
        usersArray.sort((a, b) => {
            const aOnline = a.presence?.state === 'online' ? 1 : 0;
            const bOnline = b.presence?.state === 'online' ? 1 : 0;
            if (aOnline !== bOnline) return bOnline - aOnline;
            return b.lastLoginAt - a.lastLoginAt;
        });
        setUsers(usersArray);
      } else {
        setUsers([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Determine current user's role from the loaded users list
  const currentUserData = users.find(u => u.uid === currentUser?.uid);
  const currentUserRole = currentUserData?.role || 'Worker'; // Default to Worker for safety

  const handleToggleRole = async (targetUid: string, currentRole: string) => {
    if (currentUserRole !== 'Admin') {
        alert("Unauthorized action: Only Admins can manage roles.");
        return;
    }
    if (targetUid === currentUser?.uid) {
        alert("You cannot change your own role.");
        return;
    }

    const newRole = currentRole === 'Admin' ? 'Worker' : 'Admin';
    try {
        await update(ref(db, `users/${targetUid}`), { role: newRole });
    } catch (err) {
        console.error("Failed to update role", err);
        alert("Failed to update role. Please try again.");
    }
  };

  const handleUpdateJobRole = async (targetUid: string, newJobRole: string) => {
    if (currentUserRole !== 'Admin') return;
    try {
        await update(ref(db, `users/${targetUid}`), { jobRole: newJobRole });
    } catch (err) {
        console.error("Failed to update job role", err);
    }
  };

  const formatDate = (timestamp: number) => {
    if (!timestamp) return 'Never';
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    }).format(new Date(timestamp));
  };

  return (
    <div className="flex-1 h-full glass rounded-[40px] p-8 md:p-10 flex flex-col gap-8 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/20">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">
            <UsersIcon size={24} />
        </div>
        <div>
            <h1 className="text-2xl font-bold text-white">User Management</h1>
            <p className="text-white/40 text-sm">System users history and roles</p>
        </div>
      </div>

      {/* Table Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="w-full text-left border-collapse">
            
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 pb-4 border-b border-white/10 text-white/40 text-xs font-semibold uppercase tracking-wider sticky top-0 bg-[#000000]/0 backdrop-blur-xl z-10">
                <div className="col-span-4 pl-4">User</div>
                <div className="col-span-3">Job Title</div>
                <div className="col-span-2">Access</div>
                <div className="col-span-3 text-right pr-4">Presence</div>
            </div>

            {/* Rows */}
            <div className="flex flex-col gap-2 mt-4">
                {users.map((user) => {
                    const isSelf = user.uid === currentUser?.uid;
                    const canEditRole = currentUserRole === 'Admin' && !isSelf;
                    const canEditJob = currentUserRole === 'Admin';
                    const isOnline = user.presence?.state === 'online';

                    return (
                        <div key={user.uid} className="grid grid-cols-12 gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all items-center group">
                            
                            {/* User Info */}
                            <div className="col-span-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0 border border-white/20 shadow-lg shadow-indigo-500/10 relative">
                                    {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                                    <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#1a1a1a] ${isOnline ? 'bg-emerald-500' : 'bg-slate-500'}`} />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-white text-sm font-medium truncate group-hover:text-indigo-200 transition-colors">{user.name}</h4>
                                    <p className="text-white/40 text-[11px] truncate">{user.email}</p>
                                </div>
                            </div>

                            {/* Job Title (Editable) */}
                            <div className="col-span-3">
                                {canEditJob ? (
                                    <div className="relative group/input">
                                        <input 
                                            type="text"
                                            defaultValue={user.jobRole || ''}
                                            onBlur={(e) => handleUpdateJobRole(user.uid, e.target.value)}
                                            onKeyDown={(e) => {
                                                if(e.key === 'Enter') e.currentTarget.blur();
                                            }}
                                            placeholder="Assign Role"
                                            className="w-full bg-transparent text-white/80 text-xs font-medium placeholder-white/20 focus:outline-none focus:bg-white/5 py-1.5 px-2 rounded-lg transition-colors border border-transparent focus:border-white/10"
                                            list="job-roles-suggestions"
                                        />
                                        {!user.jobRole && (
                                            <Briefcase size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none group-focus-within/input:opacity-0" />
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 px-2">
                                        <Briefcase size={12} className="text-white/20" />
                                        <span className="text-white/60 text-xs">{user.jobRole || 'No Title'}</span>
                                    </div>
                                )}
                            </div>

                            {/* Role (Access Level) */}
                            <div className="col-span-2">
                                {currentUserRole === 'Admin' ? (
                                    <button 
                                        onClick={() => canEditRole && handleToggleRole(user.uid, user.role)}
                                        disabled={!canEditRole}
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-semibold transition-all ${
                                            canEditRole ? 'hover:scale-105 active:scale-95 cursor-pointer' : 'opacity-50 cursor-not-allowed'
                                        } ${
                                            user.role === 'Admin' 
                                            ? 'border-purple-500/20 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20' 
                                            : 'border-indigo-500/20 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20'
                                        }`}
                                        title={canEditRole ? "Click to toggle role" : isSelf ? "You cannot change your own role" : "Read-only"}
                                    >
                                        <Shield size={10} />
                                        {user.role || 'Worker'}
                                    </button>
                                ) : (
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-semibold ${
                                        user.role === 'Admin' 
                                        ? 'border-purple-500/20 bg-purple-500/10 text-purple-300' 
                                        : 'border-indigo-500/20 bg-indigo-500/10 text-indigo-300'
                                    }`}>
                                        <Shield size={10} />
                                        {user.role || 'Worker'}
                                    </span>
                                )}
                            </div>

                            {/* Presence / Last Login */}
                            <div className="col-span-3 text-right flex flex-col justify-center items-end h-full">
                                {isOnline ? (
                                    <div className="flex items-center gap-1.5 text-emerald-400">
                                        <Activity size={10} className="animate-pulse" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider">Online</span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-end">
                                        <div className="flex items-center gap-1.5 text-white/30">
                                            <Clock size={10} />
                                            <span className="text-[10px]">{formatDate(user.presence?.lastSeen || user.lastLoginAt)}</span>
                                        </div>
                                        {user.presence?.reason && (
                                            <span className="text-[9px] text-white/20 capitalize">
                                                {user.presence.reason}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>

                        </div>
                    );
                })}
            </div>
            
            {/* Datalist for Job Role Suggestions */}
            <datalist id="job-roles-suggestions">
                <option value="Designer" />
                <option value="Editor" />
                <option value="Marketing" />
                <option value="Developer" />
                <option value="Manager" />
                <option value="Analyst" />
                <option value="Support" />
            </datalist>

        </div>
      </div>
    </div>
  );
};

export default UsersList;