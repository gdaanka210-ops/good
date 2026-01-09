import React, { useState } from 'react';
import { Sparkles, X, RefreshCw, FileText, Bot, Send } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ref, get } from 'firebase/database';
import { collection, getDocs } from 'firebase/firestore';
import { db, firestore } from '../firebaseConfig';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [customQuery, setCustomQuery] = useState('');

  const fetchSystemData = async () => {
    try {
      // 1. Fetch Users from Realtime DB (Presence, Roles, Activity)
      const usersRef = ref(db, 'users');
      const usersSnapshot = await get(usersRef);
      const usersData = usersSnapshot.exists() ? usersSnapshot.val() : {};
      
      // 2. Fetch Tasks from Firestore (Progress, Status)
      const tasksSnapshot = await getDocs(collection(firestore, 'tasks'));
      const tasksData = tasksSnapshot.docs.map(doc => {
        const d = doc.data();
        return {
          title: d.title,
          status: d.status,
          assignedTo: d.assignedTo?.name || 'Unassigned',
          createdAt: d.createdAt?.toDate?.().toISOString() || d.createdAt,
          acceptedAt: d.acceptedAt?.toDate?.().toISOString() || null,
          endedAt: d.endedAt?.toDate?.().toISOString() || null,
        };
      });

      return { users: usersData, tasks: tasksData };
    } catch (error) {
      console.error("Error fetching data for AI:", error);
      return { users: {}, tasks: [] };
    }
  };

  const runAnalysis = async (userPrompt?: string) => {
    setLoading(true);
    
    try {
      const data = await fetchSystemData();
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemInstruction = `
        You are an internal company analyst AI.
        You are READ-ONLY.
        You cannot create, modify, or delete data.

        IMPORTANT BEHAVIOR RULES:
        - Always generate responses based on the LATEST provided data only.
        - Do NOT reuse previous answers.
        - Ignore earlier reports when answering new questions.
        - Treat each question as a new request unless explicitly told to continue.

        FORMATTING RULES:
        - Respond in PLAIN TEXT ONLY.
        - DO NOT use Markdown (no bold, italics, headers, code blocks, #, *, etc.).
        - DO NOT use bullet points, stars, or special symbols (like -, *, •).
        - DO NOT use emojis.
        - Use UPPERCASE for section headers.
        - Put each item on a new line.
        - Keep the layout clean and spacious using whitespace.

        If asked for a Daily Report, use this exact structure:

        DAILY SUMMARY
        Tasks Completed: [Count]
        Tasks In Progress: [Count]
        Pending Assignments: [Count]

        TEAM ACTIVITY
        [List Active Users formatted as: Name (Role) Status]

        OFFLINE TEAM
        [List Offline Users formatted as: Name (Role) Last Seen]

        NOTES AND INSIGHTS
        [Brief text summary of anomalies or high-level observations]

        General rules:
        - Convert timestamps to human-readable format.
        - If no data is available for a section, write "None".
        - Do not guess or create fake data.
      `;

      // If specific question is asked, use it. Otherwise, default to Daily Report.
      const promptContent = userPrompt || `Generate the daily company report.`;

      const finalPrompt = `
        REQUEST: ${promptContent}

        ------------
        CURRENT SYSTEM DATA (READ-ONLY):
        
        USERS & PRESENCE:
        ${JSON.stringify(data.users, null, 2)}
        
        TASKS & WORKFLOW:
        ${JSON.stringify(data.tasks, null, 2)}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: finalPrompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.2, // Low temperature for precise formatting
        },
      });

      setReport(response.text || "No analysis available.");
      setLastUpdated(new Date());

    } catch (error) {
      console.error("AI Generation Error:", error);
      setReport("Analysis failed. System data may be unavailable.\n\n" + (error instanceof Error ? error.message : String(error)));
    } finally {
      setLoading(false);
      setCustomQuery('');
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (!report) {
      runAnalysis();
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    runAnalysis(customQuery);
  };

  return (
    <>
      {/* Widget Card */}
      <div 
        onClick={handleOpen}
        className="glass-dark rounded-[32px] p-6 border border-white/10 flex flex-col items-center justify-center gap-4 group cursor-pointer hover:bg-white/5 transition-colors relative overflow-hidden"
      >
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 bg-blue-500/30 blur-2xl animate-pulse rounded-full" />
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center overflow-hidden">
             <div className="w-full h-full absolute inset-0 mix-blend-overlay opacity-50 bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />
             <Bot size={24} className="text-white/90" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Analyst AI</p>
          <p className="text-white text-sm font-medium">Generate Report</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-white/10 text-[10px] text-white/60 group-hover:bg-white/10 transition-colors">
          {loading ? 'Analyzing...' : report ? 'Report Ready' : 'Waiting for input'}
        </div>
      </div>

      {/* Analysis Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="w-full max-w-3xl h-[85vh] glass rounded-[32px] border border-white/20 shadow-2xl flex flex-col overflow-hidden relative">
              
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center border border-white/20 shadow-lg">
                       <Sparkles size={20} className="text-white" />
                    </div>
                    <div>
                       <h2 className="text-xl font-bold text-white">Analyst AI</h2>
                       <p className="text-white/40 text-xs flex items-center gap-2">
                         {lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString()}` : 'System Intelligence'}
                       </p>
                    </div>
                 </div>
                 <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                 >
                    <X size={20} />
                 </button>
              </div>

              {/* Report Content */}
              <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                 {loading ? (
                    <div className="flex flex-col items-center justify-center h-full gap-6 text-white/30">
                       <div className="relative w-20 h-20">
                          <div className="absolute inset-0 border-t-2 border-blue-500 rounded-full animate-spin" />
                          <div className="absolute inset-3 border-t-2 border-indigo-400 rounded-full animate-spin reverse" />
                          <div className="absolute inset-0 flex items-center justify-center">
                             <Bot size={24} className="text-blue-500 animate-pulse" />
                          </div>
                       </div>
                       <div className="text-center space-y-2">
                           <p className="text-sm font-medium animate-pulse text-white">Analyzing System Data...</p>
                           <p className="text-xs text-white/40">Fetching Users, Tasks, and Logs</p>
                       </div>
                    </div>
                 ) : report ? (
                    <div className="prose prose-invert prose-sm max-w-none text-white/80 whitespace-pre-wrap font-sans leading-relaxed">
                       {report}
                    </div>
                 ) : (
                    <div className="flex flex-col items-center justify-center h-full gap-4 text-white/30">
                        <FileText size={48} />
                        <p>No report generated yet.</p>
                    </div>
                 )}
              </div>

              {/* Modal Footer (Input & Actions) */}
              <div className="p-4 border-t border-white/10 bg-white/5 flex flex-col gap-3">
                 
                 {/* Input Form */}
                 <form onSubmit={handleCustomSubmit} className="flex gap-2">
                    <input 
                        type="text" 
                        value={customQuery}
                        onChange={(e) => setCustomQuery(e.target.value)}
                        placeholder="Ask a specific question..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                        disabled={loading}
                    />
                    <button 
                        type="submit"
                        disabled={loading || !customQuery.trim()}
                        className="p-3 bg-blue-600 rounded-xl text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <Send size={18} />
                    </button>
                 </form>

                 <div className="flex justify-between items-center px-1">
                     <div className="text-[10px] text-white/30 uppercase tracking-wider font-medium">
                        Internal Use Only • Confidential
                     </div>
                     <button 
                        onClick={() => runAnalysis()}
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-medium transition-all"
                     >
                        <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
                        Regenerate Report
                     </button>
                 </div>
              </div>

           </div>
        </div>
      )}
    </>
  );
};

export default AiAssistant;