import React from 'react';
import { Bot } from 'lucide-react';

export default function TypingIndicator({ status = 'Interviewer is thinking...' }) {
  return (
    <div className="flex items-start gap-3 animate-fade-in my-2">
      {/* Bot Avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md flex-shrink-0 mt-1">
        <Bot className="w-4 h-4" />
      </div>

      {/* Typing Bubble */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-brand-400 animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 rounded-full bg-brand-400 animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 rounded-full bg-brand-400 animate-bounce"></div>
        </div>
        <span className="text-xs text-slate-400 italic">{status}</span>
      </div>
    </div>
  );
}
