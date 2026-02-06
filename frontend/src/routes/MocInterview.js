import React, { useState } from 'react';
import { Briefcase, Sparkles, ChevronRight, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MocInterview = () => {
  const [selectedJob, setSelectedJob] = useState("");
  const [customDescription, setCustomDescription] = useState("");

  const jobCategories = [
    ["Software Engineer", "Data Analyst", "UX/UI Designer"],
    ["Product Manager", "QA Engineer", "Business Analytics"],
    ["Marketing Specialist", "Sales Rep", "HR Specialist"]
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-slate-200 font-sans selection:bg-blue-500/30">
      <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            AI Interview Coach
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-4">
            Prepare for your <span className="text-blue-500">Dream Career.</span>
          </h1>
          <p className="text-slate-500 max-w-lg mx-auto text-lg">
            Select a role or provide a custom description to start a realistic AI-powered mock interview.
          </p>
        </div>

        {/* Main Interface Grid */}
        <div className="grid lg:grid-cols-2 gap-12 w-full items-start">
          
          {/* Left: Job Selection */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Briefcase className="text-blue-500" size={20} />
              Industry Roles
            </h3>
            
            <div className="flex flex-wrap gap-3">
              {jobCategories.flat().map((job) => (
                <button
                  key={job}
                  onClick={() => setSelectedJob(job)}
                  className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                    selectedJob === job 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]' 
                    : 'bg-white/5 border-white/10 hover:border-blue-500/50 hover:bg-white/10 text-slate-400'
                  }`}
                >
                  {job}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Custom Description & Action */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative bg-[#121212] border border-white/10 rounded-3xl p-8 space-y-6 shadow-2xl">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <MessageSquare className="text-purple-500" size={20} />
                Job Description
              </h3>
              
              <textarea
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                placeholder="Paste a specific job description or requirements here to tailor the interview questions..."
                className="w-full h-48 bg-black/50 border border-white/5 rounded-2xl p-4 text-slate-300 placeholder:text-slate-700 focus:outline-none focus:border-blue-500/50 transition-all resize-none custom-scrollbar"
              />

              <button onClick={()=>{ navigate('/moc-interview-ai')}} className="w-full py-4 bg-white text-black font-black uppercase rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
                Start Interview Session
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* Footer Info */}
        <div className="mt-20 pt-10 border-t border-white/5 w-full text-center">
            <p className="text-slate-600 text-sm italic">
              AI will analyze the selected role to generate technical, behavioral, and situational questions.
            </p>
        </div>
      </section>
    </div>
  );
};

export default MocInterview;



