
import React, { useState, useEffect } from 'react';
import CodeArea from './components/CodeArea';
import ExplanationDisplay from './components/ExplanationDisplay';
import HistoryPanel from './components/HistoryPanel';
import { Icons } from './constants';
import { explainCode } from './services/geminiService';
import { ExplanationHistoryItem, ExplanationLevel } from './types';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [language, setLanguage] = useState<string>('Auto-detect');
  const [level, setLevel] = useState<ExplanationLevel>('beginner');
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ExplanationHistoryItem[]>([]);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem('codesensei_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history
  useEffect(() => {
    localStorage.setItem('codesensei_history', JSON.stringify(history));
  }, [history]);

  const handleExplain = async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    setError(null);
    setExplanation('');

    try {
      const result = await explainCode({ code, language, level });
      setExplanation(result);
      
      // Add to history
      const newItem: ExplanationHistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        code,
        language,
        explanation: result,
        timestamp: Date.now()
      };
      setHistory(prev => [newItem, ...prev].slice(0, 10)); // Keep last 10
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (item: ExplanationHistoryItem) => {
    setCode(item.code);
    setLanguage(item.language);
    setExplanation(item.explanation);
    setError(null);
  };

  const handleDeleteHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearHistory = () => {
    if (window.confirm("Clear all recent analysis?")) {
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100 selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <Icons.Code />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white">CodeSensei</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">AI CS Tutor</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-slate-800/50 p-1 rounded-lg border border-slate-700">
            {(['beginner', 'intermediate', 'expert'] as ExplanationLevel[]).map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`px-4 py-1.5 rounded-md text-xs font-bold capitalize transition-all ${
                  level === l 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8 overflow-hidden h-[calc(100vh-80px)]">
        {/* Left Sidebar (Desktop Only) */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <HistoryPanel 
            history={history} 
            onSelect={handleSelectHistory} 
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        </aside>

        {/* Center: Input */}
        <section className="flex-1 flex flex-col min-w-0">
          <CodeArea 
            code={code} 
            setCode={setCode} 
            language={language} 
            setLanguage={setLanguage}
            onExplain={handleExplain}
            isLoading={isLoading}
          />
        </section>

        {/* Right: Explanation */}
        <section className="flex-1 bg-slate-900/40 rounded-3xl border border-slate-800 p-8 min-w-0 overflow-hidden relative">
          {error && (
            <div className="absolute top-4 left-4 right-4 bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl flex items-center space-x-3 z-20">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>{error}</span>
            </div>
          )}
          <ExplanationDisplay explanation={explanation} isLoading={isLoading} />
        </section>

        {/* Mobile History (Sticky Bottom) */}
        <div className="lg:hidden mt-4">
          <HistoryPanel 
            history={history} 
            onSelect={handleSelectHistory} 
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        </div>
      </main>

      {/* Background Orbs */}
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed -bottom-24 -right-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
    </div>
  );
};

export default App;
