import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { ref, set, onDisconnect, remove, get, update, DatabaseReference, serverTimestamp } from 'firebase/database';
import { auth, db } from '../firebaseConfig';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, logout: async () => {} });

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = async () => {
    if (!auth.currentUser) return;
    
    const uid = auth.currentUser.uid;
    const presenceRef = ref(db, `users/${uid}/presence`);
    
    try {
        // Set offline status with reason 'logout' before signing out
        await update(presenceRef, {
            state: 'offline',
            lastSeen: serverTimestamp(),
            reason: 'logout'
        });
        
        // Cancel onDisconnect to prevent overwriting 'logout' reason with 'disconnect'
        await onDisconnect(presenceRef).cancel();
        
        await auth.signOut();
    } catch (error) {
        console.error("Logout error:", error);
        await auth.signOut();
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const uid = currentUser.uid;
        
        // --- Presence System ---
        const presenceRef = ref(db, `users/${uid}/presence`);

        // 1. Setup OnDisconnect (Unexpected disconnect)
        // Automatically updates status when the client loses connection
        onDisconnect(presenceRef).update({
            state: 'offline',
            lastSeen: serverTimestamp(),
            reason: 'disconnect'
        });

        // 2. Set Online Status (Login)
        // We do this immediately upon auth state detection
        update(presenceRef, {
            state: 'online',
            loginAt: serverTimestamp(),
            lastSeen: serverTimestamp(),
            reason: 'active'
        }).catch(err => console.error("Error setting presence:", err));

        // --- User History & Role Management ---
        const userDocRef = ref(db, `users/${uid}`);
        
        try {
            const snapshot = await get(userDocRef);
            const name = currentUser.displayName || currentUser.email?.split('@')[0] || 'User';
            
            // Automatically set Admin role if username is 'sss'
            const forcedRole = name === 'sss' ? 'Admin' : undefined;

            if (snapshot.exists()) {
                const updates: any = { lastLoginAt: Date.now() };
                if (forcedRole) updates.role = forcedRole;
                await update(userDocRef, updates);
            } else {
                await set(userDocRef, {
                    uid: currentUser.uid,
                    name: name,
                    email: currentUser.email || 'No Email',
                    role: forcedRole || 'User', // Default role
                    firstLoginAt: Date.now(),
                    lastLoginAt: Date.now()
                });
            }
        } catch (error) {
            console.error("Error updating user history:", error);
        }
      }

      setUser(currentUser);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};