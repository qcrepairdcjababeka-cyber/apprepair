
import React, { useState } from 'react';
import { Bot, Sparkles, Loader2, X } from 'lucide-react';
import { InventoryItem } from '../types';
import { analyzeHandoverData } from '../services/geminiService';

interface AIAssistantProps {
  data: InventoryItem[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setIsOpen(true);
    const result = await analyzeHandoverData(data);
    setAnalysis(result);
    setIsLoading(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={handleAnalyze}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-3 rounded-xl font-semibold transition-all shadow-lg disabled:opacity-50"
      >
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Bot className="w-5 h-5" />}
        Gemini AI Insight
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="bg-indigo-900 p-6 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-800 rounded-lg">
                  <Sparkles className="w-6 h-6 text-indigo-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Laporan AI - SLoc Master</h3>
                  <p className="text-xs text-indigo-300">Dianalisis secara real-time berdasarkan data terkini</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 max-h-[60vh] overflow-y-auto bg-slate-50">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4 text-slate-500">
                  <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
                  <p className="animate-pulse">Menghitung statistik dan menganalisis tren...</p>
                </div>
              ) : (
                <div className="prose prose-indigo max-w-none text-slate-700 leading-relaxed">
                  {analysis?.split('\n').map((line, i) => (
                    <p key={i} className="mb-2">{line}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setIsOpen(false)}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
