import React from 'react';

interface LoadingScreenProps {
  imagePreview: string | null;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ imagePreview }) => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-12 animate-in fade-in duration-700">
      <div className="relative w-48 h-48 mb-10">
        {/* Outer ripples */}
        <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        <div className="absolute -inset-4 rounded-full border border-emerald-500/10 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s]"></div>
        
        {/* Scanning Container */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-[6px] border-white shadow-2xl z-10 bg-slate-100">
          {imagePreview && (
            <img 
              src={imagePreview} 
              alt="Analyzing" 
              className="w-full h-full object-cover opacity-80"
            />
          )}
          {/* Scanning Overlay */}
          <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[1px]"></div>
          <div className="absolute w-full h-1 bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] animate-scan top-0"></div>
        </div>
        
        {/* Status Badge */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
          Processing
        </div>
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-slate-800 animate-pulse">
          Analyzing Composition...
        </h3>
        <p className="text-slate-500 font-medium text-sm">
          Gemini 3 Pro is identifying materials
        </p>
      </div>
    </div>
  );
};