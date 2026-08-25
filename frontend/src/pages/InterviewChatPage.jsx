import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import TypingIndicator from '../components/TypingIndicator';
import {
  Send,
  Bot,
  User,
  Sparkles,
  FileText,
  Clock,
  ArrowRight,
  AlertCircle,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Award
} from 'lucide-react';

export default function InterviewChatPage() {
  const {
    interviewHistory,
    isAiTyping,
    questionCount,
    isInterviewComplete,
    submitCandidateAnswer,
    triggerReportGeneration,
    isGeneratingReport,
    errorMessage,
    setIsResumeDrawerOpen,
    resumeFileName
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll on new message or typing
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [interviewHistory, isAiTyping]);

  // Adjust textarea height dynamically
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [inputMessage]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isAiTyping) return;

    const msg = inputMessage;
    setInputMessage('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    await submitCandidateAnswer(msg);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Estimate total target questions (~10)
  const targetQuestions = 10;
  const progressPercent = Math.min(Math.round((questionCount / targetQuestions) * 100), 100);

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 flex flex-col h-[calc(100vh-5rem)]">
      {/* Top Header Bar */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl px-4 py-3 mb-3 flex items-center justify-between shadow-sm flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white">AI Technical Interviewer</h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Active Session
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Grounded in: <span className="text-slate-300 font-mono">{resumeFileName || 'Resume Context'}</span>
            </p>
          </div>
        </div>

        {/* Progress Tracker & Action Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
              <span>Question Turn</span>
              <span className="font-mono text-brand-400 font-bold">{questionCount}</span>
              <span className="text-slate-500">/ ~{targetQuestions}</span>
            </div>
            <div className="w-28 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-indigo-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => setIsResumeDrawerOpen(true)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Inspect your resume context"
          >
            <FileText className="w-4 h-4 text-brand-400" />
            <span className="hidden md:inline">Inspect Resume</span>
          </button>

          {/* End & Generate Report Button */}
          <button
            onClick={() => setShowFinishConfirm(true)}
            className="px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/30 text-xs font-bold transition-all flex items-center gap-1.5"
            title="Finish interview and generate report"
          >
            <Award className="w-3.5 h-3.5 text-indigo-400" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Error notification banner */}
      {errorMessage && (
        <div className="mb-3 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => handleSend()}
            className="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500/30 font-bold transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Chat Messages Container */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 rounded-2xl bg-slate-950/40 p-3 sm:p-4 border border-slate-900">
        {interviewHistory.map((msg, index) => {
          const isAi = msg.role === 'assistant';

          return (
            <div
              key={msg.id || index}
              className={`flex items-start gap-3 animate-fade-in ${
                isAi ? 'justify-start' : 'justify-end'
              }`}
            >
              {/* AI Avatar */}
              {isAi && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md ${
                  isAi
                    ? 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-sm font-normal'
                    : 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white rounded-tr-sm font-normal'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-1 text-[10px] text-slate-400 border-b border-white/5 pb-1">
                  <span className="font-bold tracking-wider uppercase">
                    {isAi ? 'Interviewer' : 'You (Candidate)'}
                  </span>
                  <span>{msg.timestamp || 'Just now'}</span>
                </div>

                <div className="whitespace-pre-wrap text-xs sm:text-sm font-sans selection:bg-brand-500/40">
                  {msg.content}
                </div>
              </div>

              {/* Candidate Avatar */}
              {!isAi && (
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* AI Typing indicator */}
        {isAiTyping && <TypingIndicator status="Claude is analyzing your answer and preparing next question..." />}

        {/* Interview Complete Banner */}
        {isInterviewComplete && (
          <div className="my-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-brand-500/10 to-indigo-500/10 border border-emerald-500/30 text-center animate-slide-up">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Interview Complete!</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
              You have completed the technical evaluation turns. Click below to generate your comprehensive 10-section performance scorecard.
            </p>
            <button
              onClick={triggerReportGeneration}
              disabled={isGeneratingReport}
              className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/25 inline-flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGeneratingReport ? 'Generating Detailed Report...' : 'View Final Interview Report'}</span>
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSend}
        className="mt-3 bg-slate-900 border border-slate-800 rounded-2xl p-2 sm:p-3 shadow-xl flex-shrink-0 flex items-end gap-2"
      >
        <textarea
          ref={textareaRef}
          rows={1}
          disabled={isAiTyping || isInterviewComplete}
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            isInterviewComplete
              ? 'Interview is finished. Click "View Final Interview Report" above.'
              : isAiTyping
              ? 'Waiting for interviewer...'
              : 'Type your response here... (Press Enter to send, Shift+Enter for multiline)'
          }
          className="flex-1 bg-transparent border-0 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-0 p-2 resize-none max-h-36 disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={!inputMessage.trim() || isAiTyping || isInterviewComplete}
          className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1.5 shadow-md shadow-brand-500/25"
        >
          <span className="hidden sm:inline">Send Answer</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Confirmation Modal to End Early */}
      {showFinishConfirm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-slide-up text-left">
            <h3 className="text-base font-bold text-white">Generate Interview Report Now?</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              You have completed <strong className="text-brand-300">{questionCount} question turns</strong> so far. We will compile all your responses and evaluate your performance across all 10 standard criteria.
            </p>

            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                onClick={() => setShowFinishConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                Continue Interview
              </button>

              <button
                onClick={() => {
                  setShowFinishConfirm(false);
                  triggerReportGeneration();
                }}
                className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-500/25 transition-all"
              >
                Yes, Generate Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
