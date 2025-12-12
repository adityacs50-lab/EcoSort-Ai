import React, { useState, useCallback } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { AnalysisResult } from '../components/AnalysisResult';
import { LoadingScreen } from '../components/LoadingScreen';
import { analyzeWasteImage } from '../services/geminiService';
import { WasteAnalysis } from '../types';
import { AlertCircle } from 'lucide-react';

export const Home: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<WasteAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback(async (file: File) => {
    setImageFile(file);
    setError(null);
    setResult(null);

    const objectUrl = URL.createObjectURL(file);
    setImagePreview(objectUrl);

    setIsAnalyzing(true);
    try {
      const analysisData = await analyzeWasteImage(file);
      setResult(analysisData);
    } catch (err) {
      console.error("Analysis failed", err);
      setError("We couldn't identify this item. Please try a clearer photo.");
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setImageFile(null);
    setImagePreview(null);
    setResult(null);
    setError(null);
    setIsAnalyzing(false);
  }, []);

  return (
    <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Error Message */}
      {error && (
        <div className="w-full mb-8 bg-red-50/80 backdrop-blur-sm border border-red-200 p-4 rounded-xl shadow-sm animate-fade-in flex items-center gap-3 max-w-2xl">
          <div className="bg-red-100 p-2 rounded-full shrink-0">
             <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-red-700 font-medium text-sm tablet-p:text-base">{error}</p>
        </div>
      )}

      {/* State: Loading */}
      {isAnalyzing && (
        <LoadingScreen imagePreview={imagePreview} />
      )}

      {/* State: Result Display */}
      {!isAnalyzing && result && imagePreview && (
        <AnalysisResult 
          result={result} 
          imagePreview={imagePreview} 
          onReset={handleReset} 
        />
      )}

      {/* State: Hero & Upload */}
      {!isAnalyzing && !result && (
        <div className="w-full flex flex-col items-center space-y-12 py-8">
          <div className="text-center mb-6 space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-emerald-100 shadow-sm text-emerald-700 text-xs tablet-p:text-sm font-medium mb-2 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Powered by Gemini 3 Pro
            </div>
            <h2 className="text-4xl tablet-p:text-5xl desktop-sm:text-7xl font-heading font-bold text-slate-800 tracking-tight leading-[1.1]">
              Identify Waste. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                Recycle Right.
              </span>
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
              Use our AI-powered vision to instantly categorize waste, get disposal instructions, and reduce your environmental footprint.
            </p>
          </div>
          
          <ImageUploader onImageSelect={handleImageSelect} />
        </div>
      )}
    </div>
  );
};