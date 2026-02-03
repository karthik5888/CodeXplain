
import React from 'react';
import { ExplanationHistoryItem } from '../types';
import { Icons } from '../constants';

interface HistoryPanelProps {
  history: ExplanationHistoryItem[];
  onSelect: (item: ExplanationHistoryItem) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onDelete, onClear }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900/50 rounded-2xl border border-slate-800 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-2">
          <Icons.History />
          <span>Recent Analysis</span>
        </h3>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="text-[10px] text-slate-500 hover:text-red-400 transition-colors flex items-center space-x-1"
          >
            <Icons.Trash />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div className="flex-grow overflow-y-auto space-y-2 no-scrollbar">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-600 italic text-sm text-center">
            <p>Your analysis history will appear here.</p>
          </div>
        ) : (
          history.map(item => (
            <div 
              key={item.id}
              onClick={() => onSelect(item)}
              className="group p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-transparent hover:border-slate-700 cursor-pointer transition-all relative overflow-hidden"
            >
              <div className="flex justify-between items-start">
                <div className="max-w-[150px]">
                  <p className="text-xs font-bold text-indigo-400 truncate uppercase tracking-wider">{item.language}</p>
                  <p className="text-xs text-slate-400 truncate mt-1 italic">
                    {item.code.substring(0, 40)}...
                  </p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-600 hover:text-red-500 transition-opacity"
                >
                  <Icons.Trash />
                </button>
              </div>
              <div className="mt-2 text-[10px] text-slate-600">
                {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
