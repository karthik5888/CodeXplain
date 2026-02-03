
import React, { useState } from 'react';
import { Icons } from '../constants';

interface ExplanationDisplayProps {
  explanation: string;
  isLoading: boolean;
}

const ExplanationDisplay: React.FC<ExplanationDisplayProps> = ({ explanation, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(explanation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col h-full space-y-6">
        <div className="h-6 w-32 bg-slate-800 animate-pulse rounded"></div>
        <div className="space-y-4">
          <div className="h-4 w-full bg-slate-800 animate-pulse rounded"></div>
          <div className="h-4 w-[90%] bg-slate-800 animate-pulse rounded"></div>
          <div className="h-4 w-[95%] bg-slate-800 animate-pulse rounded"></div>
          <div className="h-20 w-full bg-slate-800 animate-pulse rounded"></div>
          <div className="h-4 w-[85%] bg-slate-800 animate-pulse rounded"></div>
        </div>
      </div>
    );
  }

  if (!explanation) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 border-2 border-dashed border-slate-800 rounded-3xl">
        <div className="p-4 bg-slate-800 rounded-full text-slate-500">
          <Icons.Book />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-200">Sensei is Waiting</h3>
          <p className="text-slate-500 max-w-xs mx-auto mt-2">
            Paste your code on the left and click "Explain" to receive a comprehensive breakdown.
          </p>
        </div>
      </div>
    );
  }

  // Simple Markdown renderer helper (basic logic for standard formatting)
  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Headers
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold text-blue-400 mt-6 mb-2">{line.replace('### ', '')}</h3>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-blue-400 mt-8 mb-4 border-b border-slate-800 pb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-white mt-8 mb-6">{line.replace('# ', '')}</h1>;
      
      // Bold items
      const bolded = line.split(/(\*\*.*?\*\*)/g).map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} className="text-indigo-400 font-semibold">{part.slice(2, -2)}</strong>;
        }
        // Inline code
        const codeParts = part.split(/(\`.*?\`)/g).map((subPart, k) => {
           if (subPart.startsWith('`') && subPart.endsWith('`')) {
             return <code key={k} className="bg-slate-800 px-1.5 py-0.5 rounded mono text-xs text-blue-300">{subPart.slice(1, -1)}</code>;
           }
           return subPart;
        });
        return codeParts;
      });

      // Lists
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return <li key={i} className="ml-4 mb-2 text-slate-300">{bolded}</li>;
      }
      if (/^\d+\./.test(line.trim())) {
        return <div key={i} className="ml-4 mb-3 text-slate-300"><span className="font-bold text-slate-500 mr-2">{line.trim().split('.')[0]}.</span> {bolded}</div>;
      }

      return <p key={i} className="text-slate-300 leading-relaxed mb-4">{bolded}</p>;
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6 sticky top-0 bg-slate-900/80 backdrop-blur-md py-2 z-10">
        <h2 className="text-lg font-bold flex items-center space-x-2">
          <span className="bg-indigo-600 p-1 rounded-md"><Icons.Sparkles /></span>
          <span>Explanation</span>
        </h2>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
        >
          {copied ? <Icons.Check /> : <Icons.Copy />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="flex-grow overflow-y-auto pr-4 custom-scrollbar">
        {renderMarkdown(explanation)}
      </div>
    </div>
  );
};

export default ExplanationDisplay;
