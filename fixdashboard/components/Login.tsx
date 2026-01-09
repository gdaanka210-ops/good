import React, { useState } from 'react';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { LayoutGrid, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError('Invalid email or password');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-black relative overflow-hidden">
        {/* Background Image */}
       <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')`,
          filter: 'brightness(0.4) contrast(1.1)',
        }}
      />
      
      {/* Login Card */}
      <div className="glass p-10 rounded-[40px] flex flex-col items-center gap-6 relative z-10 max-w-[380px] w-full mx-4 border border-white/20 shadow-[0_0_100px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30 mb-2 shadow-lg shadow-emerald-500/20">
            <LayoutGrid size={32} />
        </div>
        
        <div className="text-center space-y-2 mb-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h1>
            <p className="text-white/40 text-xs font-medium">Enter your credentials to access the dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
            {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                    <AlertCircle size={14} />
                    {error}
                </div>
            )}

            <div className="space-y-1.5">
                <label className="text-white/60 text-[10px] font-bold uppercase tracking-wider ml-1">Email</label>
                <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl px-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all text-sm"
                    placeholder="admin@lumina.com"
                    required
                />
            </div>

            <div className="space-y-1.5">
                <label className="text-white/60 text-[10px] font-bold uppercase tracking-wider ml-1">Password</label>
                <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl px-4 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all text-sm"
                    placeholder="••••••••"
                    required
                />
            </div>

            <button 
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-white text-black rounded-2xl font-bold text-sm hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-2 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? 'Signing in...' : 'Sign In'}
            </button>
        </form>
      </div>
    </div>
  );
};

export default Login;