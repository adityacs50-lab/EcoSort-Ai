import React, { useRef, useState } from 'react';
import { Camera, Upload, ScanLine } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onImageSelect(event.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onImageSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full max-w-lg desktop-sm:max-w-xl mx-auto">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        ref={fileInputRef}
        className="hidden"
      />
      
      <div 
        onClick={triggerFileInput}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          group relative overflow-hidden rounded-[2rem] border-2 border-dashed
          transition-all duration-500 cursor-pointer w-full 
          aspect-[4/3] tablet-l:aspect-[16/9]
          flex flex-col items-center justify-center
          ${isDragging 
            ? 'border-emerald-500 bg-emerald-50/50 scale-[1.02]' 
            : 'border-slate-200 bg-white/50 hover:border-emerald-400 hover:bg-white hover:shadow-xl hover:shadow-emerald-900/5'
          }
        `}
      >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/0 via-teal-50/0 to-emerald-50/0 group-hover:from-emerald-50/50 group-hover:via-teal-50/30 group-hover:to-transparent transition-all duration-700 opacity-0 group-hover:opacity-100"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center p-8 space-y-5">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-100 rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group-hover:scale-110 transition-transform duration-500 relative">
              <ScanLine className="w-8 h-8 text-emerald-600" />
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-xl font-heading font-bold text-slate-800">
              Upload Waste Photo
            </h3>
            <p className="text-slate-500 text-sm max-w-[200px] mx-auto leading-relaxed">
              Drag & drop or tap to open camera
            </p>
          </div>

          <div className="flex gap-3 pt-2">
             <span className="inline-flex items-center text-xs font-semibold px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100">
               <Camera size={14} className="mr-1.5" /> Camera
             </span>
             <span className="inline-flex items-center text-xs font-semibold px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg border border-slate-100">
               <Upload size={14} className="mr-1.5" /> Upload
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};