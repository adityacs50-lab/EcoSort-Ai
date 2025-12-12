import React from 'react';
import { Camera, ScanLine, CheckCircle2, Lightbulb, Smartphone, Recycle } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-heading font-bold text-slate-800 mb-6">Simple Steps to Sustainability</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Our technology simplifies the complex world of waste management into three intuitive steps. No more guessing—just snap and sort.
        </p>
      </div>

      <div className="space-y-20 relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-100 via-emerald-200 to-emerald-100 -z-10 transform -translate-x-1/2"></div>

        {/* Step 1 */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 relative">
          <div className="md:w-1/2 flex justify-end">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-white/60 relative group hover:-translate-y-1 transition-transform duration-300 w-full max-w-md">
              <div className="absolute -right-3 top-8 w-6 h-6 bg-slate-50 transform rotate-45 border-t border-r border-white hidden md:block"></div>
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <Camera size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">1. Capture the Item</h3>
              <p className="text-slate-500 leading-relaxed">
                Open the app and take a clear photo of the waste item you want to dispose of. Ensure good lighting and that the item is centered in the frame.
              </p>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-start">
             <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-lg z-10 border-4 border-slate-50">1</div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16 relative">
          <div className="md:w-1/2 flex justify-start">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-white/60 relative group hover:-translate-y-1 transition-transform duration-300 w-full max-w-md">
               <div className="absolute -left-3 top-8 w-6 h-6 bg-slate-50 transform -rotate-45 border-t border-l border-white hidden md:block"></div>
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <ScanLine size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">2. AI Analysis</h3>
              <p className="text-slate-500 leading-relaxed">
                Google's Gemini 3 Pro model analyzes the visual features of the object, identifying the material (plastic, glass, organic) and its condition in real-time.
              </p>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-end">
             <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-lg z-10 border-4 border-slate-50">2</div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 relative">
          <div className="md:w-1/2 flex justify-end">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-white/60 relative group hover:-translate-y-1 transition-transform duration-300 w-full max-w-md">
              <div className="absolute -right-3 top-8 w-6 h-6 bg-slate-50 transform rotate-45 border-t border-r border-white hidden md:block"></div>
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">3. Instant Guidance</h3>
              <p className="text-slate-500 leading-relaxed">
                Receive an immediate classification (Recycle, Compost, Trash) along with specific preparation steps like "Rinse" or "Remove Cap" to ensure proper processing.
              </p>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-start">
             <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-lg z-10 border-4 border-slate-50">3</div>
          </div>
        </div>
      </div>

      {/* Best Practices Section */}
      <div className="mt-24 bg-gradient-to-br from-emerald-900 to-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h3 className="text-2xl font-heading font-bold mb-8 flex items-center gap-3">
            <Lightbulb className="text-yellow-400" /> Pro Tips for Better Sorting
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <Smartphone className="w-8 h-8 text-emerald-400 mb-4" />
              <h4 className="font-bold mb-2">Check Local Rules</h4>
              <p className="text-sm text-slate-300 leading-relaxed">Recycling rules vary by city. Use our app to learn general guidelines, but always double-check your local municipality's website.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <Recycle className="w-8 h-8 text-blue-400 mb-4" />
              <h4 className="font-bold mb-2">Clean & Dry</h4>
              <p className="text-sm text-slate-300 leading-relaxed">Food residue ruins recycling. A quick rinse ensures your plastic or glass bottle can actually be processed into new materials.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <ScanLine className="w-8 h-8 text-purple-400 mb-4" />
              <h4 className="font-bold mb-2">Don't Wish-cycle</h4>
              <p className="text-sm text-slate-300 leading-relaxed">If you're unsure, throwing it in the trash is often better than contaminating a recycling bin. Or just scan it with EcoSort!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};