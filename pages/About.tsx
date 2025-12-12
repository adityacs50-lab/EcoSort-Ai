import React from 'react';
import { Sparkles, Globe, Target, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-5xl mx-auto">
      
      {/* Hero Section */}
      <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden mb-16">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none"></div>
         
         <div className="relative z-10">
           <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-sm font-semibold mb-6">
             Our Mission
           </span>
           <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
             Empowering the world to <br/> 
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">eliminate waste confusion.</span>
           </h2>
           <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
             We believe that sustainable habits should be easy, not a chore. By combining cutting-edge AI with intuitive design, we're building a future where every item finds its right place.
           </p>
         </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-20">
        
        {/* The Problem */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <Globe className="text-blue-500" /> The Challenge
          </h3>
          <p className="text-slate-600 leading-relaxed">
            Global waste generation is skyrocketing, yet recycling rates remain stagnant. The biggest culprit? <strong>Confusion.</strong> With complex labeling and varying local rules, "wish-cycling" (tossing uncertain items in the recycling bin) leads to contamination, causing entire batches of recyclables to be sent to landfills.
          </p>
        </div>

        {/* The Solution */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <Target className="text-emerald-500" /> Our Solution
          </h3>
          <p className="text-slate-600 leading-relaxed">
            EcoSort Vision removes the cognitive load from recycling. Instead of reading tiny numbers on plastic bottoms, users simply take a photo. We provide instant, accurate classification and actionable disposal instructions, turning a moment of hesitation into a confident, eco-friendly action.
          </p>
        </div>
      </div>

      {/* Technology Section */}
      <div className="bg-white rounded-3xl p-10 shadow-lg shadow-slate-200/50 border border-slate-100">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 space-y-6">
             <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-2">
                <Sparkles size={24} />
             </div>
             <h3 className="text-3xl font-heading font-bold text-slate-800">Powered by Gemini 3 Pro</h3>
             <p className="text-slate-600 leading-relaxed">
               Our system leverages Google's most advanced multimodal model, <strong>Gemini 3 Pro</strong>. Unlike traditional object detection that simply draws a box around "bottle", Gemini reasons about the object's visual properties.
             </p>
             <ul className="space-y-3">
               <li className="flex items-center gap-3 text-slate-700">
                 <Zap size={18} className="text-yellow-500" /> Identifies material type (PET, HDPE, Glass)
               </li>
               <li className="flex items-center gap-3 text-slate-700">
                 <Zap size={18} className="text-yellow-500" /> Detects contamination (food residue)
               </li>
               <li className="flex items-center gap-3 text-slate-700">
                 <Zap size={18} className="text-yellow-500" /> Recommends specific prep steps
               </li>
             </ul>
          </div>
          <div className="md:w-1/2">
             <div className="bg-slate-900 rounded-2xl p-6 text-slate-300 font-mono text-xs md:text-sm leading-relaxed overflow-hidden relative">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-purple-500 to-blue-500"></div>
               <div className="opacity-50">
                 {`> Analyzing image content...`} <br/>
                 {`> Object detected: "Takeout Container"`} <br/>
                 {`> Material: Black Polypropylene (Plastic #5)`} <br/>
                 {`> Status: Soiled with food residue`} <br/>
                 {`> Reasoning: Black plastic is often IR-invisible to sorters.`} <br/>
                 {`> Generating disposal plan...`} <br/>
               </div>
               <div className="text-emerald-400 mt-2 font-bold">
                 {`> RESULT: TRASH (unless specialized facility)`}
               </div>
             </div>
          </div>
        </div>
      </div>

    </div>
  );
};