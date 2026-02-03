
import React from 'react';
import { LANGUAGES } from '../constants';

interface CodeAreaProps {
  code: string;
  setCode: (code: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
  onExplain: () => void;
  isLoading: boolean;
}

const CodeArea: React.FC<CodeAreaProps> = ({ 
  code, setCode, language, setLanguage, onExplain, isLoading 
}) => {
  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-400">Source Code</label>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-slate-800 border border-slate-700 text-sm rounded-md px-3 py-1 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {LANGUAGES.map(lang => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
      </div>
      
      <div className="relative flex-grow group">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// Paste your code here..."
          className="w-full h-full p-4 bg-slate-900 border border-slate-700 rounded-xl mono text-sm text-slate-300 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-slate-600"
          spellCheck={false}
        />
        <div className="absolute top-2 right-2 flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold text-slate-600 bg-slate-800 px-2 py-0.5 rounded tracking-widest pointer-events-none">
              {language === 'Auto-detect' ? 'DETECT' : language}
            </span>
        </div>
      </div>

      <button
        onClick={onExplain}
        disabled={isLoading || !code.trim()}
        className={`w-full py-4 px-6 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg ${
          isLoading || !code.trim() 
          ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
          : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white hover:shadow-blue-500/20 active:scale-[0.98]'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Analyzing Code...</span>
          </div>
        ) : (
          <>
            <span>Explain This Code</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="13 17 18 12 13 7"/><path d="M6 18l5-6-5-6"/></svg>
          </>
        )}
      </button>
    </div>
  );
};

export default CodeArea;
