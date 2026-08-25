import React from 'react';
import { useApp } from '../context/AppContext';
import { Bot, FileText, Sparkles, RotateCcw, Volume2, VolumeX, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Navbar() {
  const {
    currentStep,
    setCurrentStep,
    resumeText,
    isResumeDrawerOpen,
    setIsResumeDrawerOpen,
    speechEnabled,
    setSpeechEnabled,
    serverStatus,
    resetAll,
    questionCount
  } = useApp();

  const steps = [
    { id: 'landing', label: 'Start' },
    { id: 'source', label: 'Resume', activeOn: ['upload', 'builder'] },
    { id: 'interview', label: 'Live Interview' },
    { id: 'report', label: 'Report & Score' },
  ];

  const getStepStatus = (step) => {
    if (step.id === currentStep || (step.activeOn && step.activeOn.includes(currentStep))) {
      return 'active';
    }
    if (
      (step.id === 'landing' && currentStep !== 'landing') ||
      (step.id === 'source' && ['interview', 'report'].includes(currentStep)) ||
      (step.id === 'interview' && currentStep === 'report')
    ) {
      return 'completed';
    }
    return 'upcoming';
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div
          onClick={resetAll}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-300 bg-clip-text text-transparent">
                AI Resume Interviewer
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20">
                Claude Powered
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Role-Calibrated Technical Interview Platform
            </p>
          </div>
        </div>

        {/* Step Breadcrumb (Visible on Tablet & Desktop) */}
        {currentStep !== 'landing' && (
          <nav aria-label="Progress" className="hidden md:flex items-center gap-1 lg:gap-2">
            {steps.map((s, idx) => {
              const status = getStepStatus(s);
              return (
                <React.Fragment key={s.id}>
                  {idx > 0 && (
                    <div className={`w-4 lg:w-6 h-0.5 ${status !== 'upcoming' ? 'bg-brand-500/60' : 'bg-slate-800'}`} />
                  )}
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                      status === 'active'
                        ? 'bg-brand-500/15 text-brand-300 border border-brand-500/30'
                        : status === 'completed'
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                        status === 'active'
                          ? 'bg-brand-500 text-white font-bold'
                          : status === 'completed'
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-slate-800 text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{s.label}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* TTS Audio toggle */}
          {currentStep === 'interview' && (
            <button
              onClick={() => setSpeechEnabled(!speechEnabled)}
              title={speechEnabled ? 'Mute AI Voice' : 'Enable AI Read Aloud'}
              className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-all ${
                speechEnabled
                  ? 'bg-brand-500/20 text-brand-300 border-brand-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              {speechEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-brand-400" />
                  <span className="hidden sm:inline text-[11px]">Voice On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="hidden sm:inline text-[11px]">Voice Off</span>
                </>
              )}
            </button>
          )}

          {/* Quick Resume Drawer Button */}
          {resumeText && currentStep === 'interview' && (
            <button
              onClick={() => setIsResumeDrawerOpen(!isResumeDrawerOpen)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 flex items-center gap-1.5 transition-colors shadow-sm"
              title="View your resume context"
            >
              <FileText className="w-3.5 h-3.5 text-brand-400" />
              <span className="hidden sm:inline">My Resume</span>
            </button>
          )}

          {/* Engine indicator */}
          <div
            className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
              serverStatus.hasApiKey
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
            }`}
            title={
              serverStatus.hasApiKey
                ? 'Claude API is connected and active'
                : 'Running in smart simulation mode (Configure ANTHROPIC_API_KEY in backend/.env for live Claude responses)'
            }
          >
            {serverStatus.hasApiKey ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Claude Live</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Simulation Mode</span>
              </>
            )}
          </div>

          {/* Restart Button */}
          {currentStep !== 'landing' && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to exit and start over?')) {
                  resetAll();
                }
              }}
              className="p-2 rounded-lg text-xs text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Start Over"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
