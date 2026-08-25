import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';
import html2pdf from 'html2pdf.js';
import {
  Award,
  Download,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Code,
  MessageSquare,
  FileSearch,
  ListOrdered,
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  Loader2
} from 'lucide-react';

export default function ReportPage() {
  const { reportData, isGeneratingReport, resetAll, resumeFileName } = useApp();
  const [copied, setCopied] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [activeMistakeIndex, setActiveMistakeIndex] = useState(null);
  const reportRef = useRef(null);

  // Trigger celebration confetti on report load
  useEffect(() => {
    if (reportData) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [reportData]);

  // Copy full Markdown
  const handleCopyMarkdown = () => {
    if (!reportData?.reportMarkdown) return;
    navigator.clipboard.writeText(reportData.reportMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Export to PDF
  const handleDownloadPdf = () => {
    if (!reportRef.current) return;
    setIsExportingPdf(true);

    const element = reportRef.current;
    const opt = {
      margin: [10, 10, 10, 10],
      filename: `Technical_Interview_Report_${new Date().toISOString().slice(0, 10)}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#0f172a' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        setIsExportingPdf(false);
      })
      .catch((err) => {
        console.error('PDF export error:', err);
        window.print(); // Fallback to browser print dialog
        setIsExportingPdf(false);
      });
  };

  if (isGeneratingReport) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center mb-4">
          <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
        </div>
        <h2 className="text-xl font-bold text-white">Synthesizing Comprehensive Evaluation...</h2>
        <p className="text-xs text-slate-400 max-w-md mt-2 leading-relaxed">
          Claude is evaluating all your interview answers, calibrating technical depth, analyzing architectural tradeoffs, and building your personalized 10-section report.
        </p>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 animate-fade-in">
        <AlertTriangle className="w-12 h-12 text-amber-400 mb-3" />
        <h2 className="text-lg font-bold text-white">No Report Generated Yet</h2>
        <p className="text-xs text-slate-400 mt-1 mb-4">Complete an interview session to view your performance scorecard.</p>
        <button
          onClick={resetAll}
          className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition-all"
        >
          Start New Interview
        </button>
      </div>
    );
  }

  const structured = reportData.structuredReport || {};
  const score = structured.score || 8.0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in text-left">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-1">
            <Award className="w-3.5 h-3.5" />
            <span>Interview Evaluation Complete</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Final Technical Interview Report
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Evaluated on: {new Date().toLocaleDateString('en-US', { dateStyle: 'full' })} &bull; Profile: {resumeFileName || 'Resume Candidate'}
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto no-print">
          <button
            onClick={handleCopyMarkdown}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-brand-500/25 flex items-center gap-1.5 transition-all hover:scale-105 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isExportingPdf ? 'Exporting...' : 'Download PDF'}</span>
          </button>

          <button
            onClick={resetAll}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors"
            title="Start New Interview"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Printable / Viewable Report Container */}
      <div ref={reportRef} className="space-y-6">
        {/* SECTION 1: Overall Performance & Scorecard Banner */}
        <div className="report-card rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900/90 to-brand-950/40 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white">1. Overall Performance</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {structured.overallPerformance?.replace(/^Score:?\s*[0-9.]+\/10/i, '').trim() ||
                  'The candidate demonstrated strong foundational knowledge with good problem-solving ability across the technical stack.'}
              </p>
            </div>

            {/* Score Badge */}
            <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex-shrink-0 shadow-inner">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 via-teal-300 to-brand-300 bg-clip-text text-transparent">
                  {score.toFixed(1)}
                </div>
                <div className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Out of 10</div>
              </div>
              <div className="h-10 w-[1px] bg-slate-800" />
              <div className="text-left text-xs">
                <span className="font-bold text-emerald-400 block">
                  {score >= 8.5 ? 'Strong Hire / Advanced' : score >= 7.0 ? 'Interview Ready' : 'Needs Targeted Prep'}
                </span>
                <span className="text-[11px] text-slate-400">Readiness Calibrated</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2 & 3: Strengths & Mistakes (Side by Side or Stacked) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* SECTION 2: Strengths */}
          <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">2. Key Strengths</h3>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans space-y-2">
                {structured.strengths || 'Strong communication and clear articulation of project architecture.'}
              </div>
            </div>
          </div>

          {/* SECTION 3: Mistakes & Weak Points */}
          <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">3. Identified Mistakes & Actionable Fixes</h3>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans space-y-2">
                {structured.mistakes || 'Lacked quantitative metrics on scaling tradeoffs under high load.'}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: Technical Skills Analysis */}
        <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
            <Code className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-bold text-white">4. Technical Skills Analysis</h3>
          </div>
          <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
            {structured.technicalSkills || 'Technical capabilities match the expected role requirements.'}
          </div>
        </div>

        {/* SECTION 5 & 6: Communication & Resume Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* SECTION 5: Communication Analysis */}
          <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
              <MessageSquare className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-bold text-white">5. Communication Analysis</h3>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
              {structured.communication || 'Clear and concise delivery with appropriate professional tone.'}
            </div>
          </div>

          {/* SECTION 6: Resume Analysis */}
          <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
              <FileSearch className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-bold text-white">6. Resume Audit & Credibility</h3>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
              {structured.resumeAnalysis || 'Projects and skill assertions are well aligned with actual technical answers.'}
            </div>
          </div>
        </div>

        {/* SECTION 7 & 8: Improvement Plan & Future Predictions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* SECTION 7: Improvement Plan */}
          <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">7. Prioritized Improvement Plan</h3>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
              {structured.improvementPlan || '1. Deepen database indexing knowledge. 2. Practice explaining system design tradeoffs.'}
            </div>
          </div>

          {/* SECTION 8: Future Interview Prediction */}
          <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
              <ShieldCheck className="w-5 h-5 text-sky-400" />
              <h3 className="text-base font-bold text-white">8. Future Interview Prediction</h3>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
              {structured.futurePredictions || 'Expect deep follow-ups on database locking, caching strategies, and concurrency.'}
            </div>
          </div>
        </div>

        {/* SECTION 9: 10 Recommended Practice Questions */}
        <div className="report-card rounded-2xl p-6 bg-slate-900/80 border border-slate-800 shadow-md">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">9. Recommended Practice Questions</h3>
          </div>
          <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans space-y-2">
            {structured.practiceQuestions || '1. Explain how to design a distributed rate limiter. 2. How to prevent SQL injection in dynamic ORM queries.'}
          </div>
        </div>

        {/* SECTION 10: Final Recommendation */}
        <div className="report-card rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-slate-900 to-indigo-950/50 border border-indigo-500/30 shadow-xl">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800">
            <Award className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">10. Final Recommendation</h3>
          </div>
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
            {structured.finalRecommendation || 'The candidate is well-positioned for technical interviews. Solidify system design tradeoffs to maximize offer outcomes.'}
          </div>
        </div>
      </div>

      {/* Bottom Floating Retake Bar */}
      <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
        <p className="text-xs text-slate-400">
          Want to test another project or practice under harder conditions?
        </p>

        <button
          onClick={resetAll}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Start Another Interview</span>
        </button>
      </div>
    </div>
  );
}
