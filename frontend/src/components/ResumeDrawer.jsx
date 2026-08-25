import React from 'react';
import { useApp } from '../context/AppContext';
import { X, FileText, Copy, Check } from 'lucide-react';

export default function ResumeDrawer() {
  const { isResumeDrawerOpen, setIsResumeDrawerOpen, resumeText, resumeFileName } = useApp();
  const [copied, setCopied] = React.useState(false);

  if (!isResumeDrawerOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsResumeDrawerOpen(false)}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col animate-slide-up">
          {/* Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-400" />
              <div>
                <h3 className="text-sm font-bold text-slate-100">Resume Context</h3>
                <p className="text-[11px] text-slate-400 truncate max-w-[200px]">
                  {resumeFileName || 'Active Resume Profile'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                title="Copy Resume Content"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsResumeDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-5 overflow-y-auto font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap selection:bg-brand-500/30">
            {resumeText || 'No resume content available.'}
          </div>

          {/* Footer Note */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/40 text-[11px] text-slate-400 text-center">
            The interviewer uses this exact text as grounded context for questions.
          </div>
        </div>
      </div>
    </div>
  );
}
