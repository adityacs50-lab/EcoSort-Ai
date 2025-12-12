import React, { useState, useEffect } from 'react';
import { WasteAnalysis, WasteCategory } from '../types';
import { Recycle, Trash2, Sprout, AlertTriangle, HeartHandshake, HelpCircle, RefreshCcw, Info, Share2, ListChecks } from 'lucide-react';

interface AnalysisResultProps {
  result: WasteAnalysis;
  imagePreview: string;
  onReset: () => void;
}

const getCategoryStyles = (category: WasteCategory) => {
  switch (category) {
    case WasteCategory.RECYCLE:
      return {
        bg: 'bg-blue-50',
        border: 'border-blue-100',
        text: 'text-blue-900',
        subtext: 'text-blue-700',
        icon: <Recycle className="w-6 h-6 text-blue-600" />,
        gradient: 'from-blue-500 to-cyan-400'
      };
    case WasteCategory.COMPOST:
      return {
        bg: 'bg-green-50',
        border: 'border-green-100',
        text: 'text-green-900',
        subtext: 'text-green-700',
        icon: <Sprout className="w-6 h-6 text-green-600" />,
        gradient: 'from-emerald-500 to-green-400'
      };
    case WasteCategory.TRASH:
      return {
        bg: 'bg-slate-50',
        border: 'border-slate-200',
        text: 'text-slate-900',
        subtext: 'text-slate-700',
        icon: <Trash2 className="w-6 h-6 text-slate-600" />,
        gradient: 'from-slate-500 to-gray-400'
      };
    case WasteCategory.HAZARDOUS:
      return {
        bg: 'bg-red-50',
        border: 'border-red-100',
        text: 'text-red-900',
        subtext: 'text-red-700',
        icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
        gradient: 'from-red-500 to-orange-400'
      };
    case WasteCategory.DONATE:
      return {
        bg: 'bg-purple-50',
        border: 'border-purple-100',
        text: 'text-purple-900',
        subtext: 'text-purple-700',
        icon: <HeartHandshake className="w-6 h-6 text-purple-600" />,
        gradient: 'from-purple-500 to-fuchsia-400'
      };
    default:
      return {
        bg: 'bg-gray-50',
        border: 'border-gray-200',
        text: 'text-gray-900',
        subtext: 'text-gray-700',
        icon: <HelpCircle className="w-6 h-6 text-gray-600" />,
        gradient: 'from-gray-500 to-slate-400'
      };
  }
};

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, imagePreview, onReset }) => {
  const styles = getCategoryStyles(result.category);
  const [animatedConfidence, setAnimatedConfidence] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedConfidence(Math.round(result.confidence * 100));
    }, 200);
    return () => clearTimeout(timer);
  }, [result.confidence]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        const response = await fetch(imagePreview);
        const blob = await response.blob();
        const file = new File([blob], 'ecosort-analysis.jpg', { type: blob.type });
        
        const shareData = {
            title: `EcoSort Vision: ${result.itemName}`,
            text: `I just identified a ${result.itemName} as ${result.category} using EcoSort Vision! 🌿\n\n${result.disposalSteps ? result.disposalSteps.join('\n') : result.instructions}\n\nEco Tip: ${result.ecoTip}`,
            files: [file]
        };

        if (navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
        } else {
             // Fallback if files not supported
             await navigator.share({
                title: shareData.title,
                text: shareData.text,
                url: window.location.href
             });
        }
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers without Web Share API
      alert("Sharing is not supported on this browser/device.");
    }
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Card Container */}
      <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-white/50">
        
        {/* 
           Split Layout Transition:
           Stacked: < 835px (Mobile & Tablet Portrait)
           Side-by-side: >= 835px (Tablet Landscape & Desktop)
        */}
        <div className="flex flex-col tablet-l:flex-row">
          
          {/* Left: Image & Quick Stats */}
          <div className="tablet-l:w-2/5 relative h-72 tablet-p:h-96 tablet-l:h-auto bg-slate-100 min-h-[320px]">
            <img 
              src={imagePreview} 
              alt="Analyzed Item" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 tablet-p:p-8">
               <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold mb-2 w-fit">
                  Detected Object
               </span>
               <h2 className="text-2xl tablet-p:text-3xl font-heading font-bold text-white leading-tight mb-1">
                 {result.itemName}
               </h2>
               <div className="flex items-center text-white/80 text-sm">
                 <span className="mr-2">AI Confidence</span>
                 <div className="h-1 w-16 bg-white/30 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-400 transition-all duration-1000 ease-out" style={{width: `${animatedConfidence}%`}}></div>
                 </div>
                 <span className="ml-2 text-xs font-mono opacity-80">{animatedConfidence}%</span>
               </div>
            </div>
          </div>

          {/* Right: Analysis Details */}
          <div className="tablet-l:w-3/5 p-6 tablet-p:p-8 flex flex-col">
            
            {/* Header / Category */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Classification</p>
                <div className={`flex items-center gap-2 ${styles.text}`}>
                  {styles.icon}
                  <h3 className="text-2xl tablet-p:text-3xl font-heading font-bold">{result.category}</h3>
                </div>
              </div>
              
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${styles.gradient} opacity-20 blur-xl absolute right-8 top-8`}></div>
            </div>

            <hr className="border-slate-100 mb-6" />

            {/* Content Body */}
            <div className="flex-grow space-y-6">
              
              {/* Description */}
              <div>
                 <p className="text-slate-600 leading-relaxed text-sm tablet-p:text-base">
                   {result.description}
                 </p>
              </div>

              {/* Action Plan (Steps) */}
              <div className={`rounded-xl p-6 ${styles.bg} border ${styles.border}`}>
                <div className="flex items-center gap-2 mb-4">
                   <div className="bg-white p-1.5 rounded-full shadow-sm">
                     <ListChecks size={18} className={styles.subtext} />
                   </div>
                   <h4 className={`font-bold text-base ${styles.text}`}>How to Dispose</h4>
                </div>
                
                <div className="space-y-3">
                  {result.disposalSteps && result.disposalSteps.length > 0 ? (
                    result.disposalSteps.map((step, index) => (
                      <div key={index} className="flex gap-3 items-start group">
                        <span className={`flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-white/60 border ${styles.border} ${styles.subtext} text-xs font-bold shadow-sm group-hover:bg-white group-hover:scale-110 transition-all`}>
                          {index + 1}
                        </span>
                        {/* Remove potential numbering from API text to avoid double numbering */}
                        <p className={`text-sm ${styles.subtext} pt-0.5 leading-relaxed`}>
                          {step.replace(/^\d+[\.\)]\s*/, '')}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className={`text-sm ${styles.subtext}`}>{result.instructions}</p>
                  )}
                </div>
              </div>

              {/* Eco Tip */}
              <div className="flex gap-3 items-start p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100/50">
                 <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700 shrink-0">
                   <Info size={18} />
                 </div>
                 <div>
                   <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wide mb-1">Did you know?</h5>
                   <p className="text-sm text-emerald-700/90 italic">
                     "{result.ecoTip}"
                   </p>
                 </div>
              </div>

            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col-reverse gap-3 tablet-p:flex-row tablet-p:justify-end">
               <button
                onClick={handleShare}
                className="group flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-50 text-slate-600 font-medium text-sm hover:bg-slate-100 hover:text-slate-800 transition-all duration-300 border border-slate-200"
              >
                <Share2 size={18} />
                Share
              </button>
              <button 
                onClick={onReset}
                className="group w-full tablet-p:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-medium text-sm hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-slate-200 hover:shadow-emerald-200"
              >
                <RefreshCcw size={16} className="group-hover:-rotate-180 transition-transform duration-500" />
                Scan Next Item
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};