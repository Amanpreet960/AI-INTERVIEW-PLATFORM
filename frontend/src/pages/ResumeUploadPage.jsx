import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { uploadAndParseResume, validateResumeText } from '../services/api';
import { UploadCloud, FileText, ArrowLeft, ArrowRight, Loader2, CheckCircle2, AlertCircle, RefreshCw, FileUp, ClipboardList } from 'lucide-react';

export default function ResumeUploadPage() {
  const { setCurrentStep, beginInterviewSession, resumeText, setResumeText, setResumeFileName } = useApp();

  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'paste'
  const [selectedFile, setSelectedFile] = useState(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState('');
  const [extractedPreview, setExtractedPreview] = useState(resumeText || '');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileChange = async (file) => {
    if (!file) return;

    // Validate type
    const validExtensions = ['.pdf', '.docx', '.doc', '.txt', '.md'];
    const hasValidExt = validExtensions.some((ext) => file.name.toLowerCase().endsWith(ext));

    if (!hasValidExt) {
      setParseError('Please upload a valid PDF, DOCX, or TXT file.');
      return;
    }

    setSelectedFile(file);
    setParseError('');
    setIsParsing(true);

    try {
      const result = await uploadAndParseResume(file);
      setExtractedPreview(result.text);
      setResumeText(result.text);
      setResumeFileName(file.name);
      setIsParsing(false);
    } catch (err) {
      console.error('File parsing failed:', err);
      setParseError(err.message || 'Failed to extract text from this file. You can paste the text manually below.');
      setIsParsing(false);
    }
  };

  // Drag and Drop handlers
  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const onDragLeave = () => {
    setIsDragOver(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  // Handle Proceed to Interview
  const handleProceed = async () => {
    const textToUse = extractedPreview.trim();
    if (!textToUse || textToUse.length < 50) {
      setParseError('Please provide a more detailed resume (at least 50 characters) so the interviewer has enough context to ask role-appropriate questions.');
      return;
    }

    setResumeText(textToUse);
    if (!selectedFile && activeTab === 'paste') {
      setResumeFileName('Pasted_Resume.txt');
    }

    await beginInterviewSession(textToUse);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
      {/* Back button */}
      <button
        onClick={() => setCurrentStep('landing')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      {/* Header */}
      <div className="text-left mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-3">
          <UploadCloud className="w-3.5 h-3.5" />
          <span>Resume Ingestion</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Upload or Paste Your Resume
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Our parser will extract your projects, work experience, tech stack, and education to ground your technical interview.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex border-b border-slate-800 mb-6">
        <button
          onClick={() => setActiveTab('upload')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'upload'
              ? 'border-brand-500 text-brand-400 bg-brand-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileUp className="w-4 h-4" />
          <span>Upload PDF / DOCX</span>
        </button>

        <button
          onClick={() => setActiveTab('paste')}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
            activeTab === 'paste'
              ? 'border-brand-500 text-brand-400 bg-brand-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>Paste Text Directly</span>
        </button>
      </div>

      {/* Error alert */}
      {parseError && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-start gap-3 text-rose-300 text-sm">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Extraction Notice</p>
            <p className="text-xs text-rose-300/90 mt-0.5">{parseError}</p>
          </div>
        </div>
      )}

      {/* TAB 1: File Upload */}
      {activeTab === 'upload' && (
        <div className="space-y-6">
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
              isDragOver
                ? 'border-brand-500 bg-brand-500/10 scale-[0.99]'
                : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.doc,.txt,.md"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
            />

            <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center mx-auto mb-4">
              {isParsing ? (
                <Loader2 className="w-8 h-8 animate-spin text-brand-400" />
              ) : (
                <UploadCloud className="w-8 h-8" />
              )}
            </div>

            <h3 className="text-lg font-bold text-white">
              {isParsing ? 'Parsing resume document...' : 'Click to select or drag and drop your resume file'}
            </h3>
            <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto">
              Supported formats: <span className="text-slate-300 font-mono">PDF (.pdf), Word (.docx), Plain Text (.txt)</span> (Max 10MB)
            </p>

            {selectedFile && !isParsing && (
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono">
                <FileText className="w-3.5 h-3.5 text-brand-400" />
                <span>{selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Paste Text Directly */}
      {activeTab === 'paste' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">
              Paste your resume content (Plain text or Markdown):
            </label>
            <span className="text-[11px] text-slate-500 font-mono">
              {extractedPreview.length} characters
            </span>
          </div>

          <textarea
            rows={12}
            value={extractedPreview}
            onChange={(e) => {
              setExtractedPreview(e.target.value);
              setResumeText(e.target.value);
              if (parseError) setParseError('');
            }}
            placeholder="Paste your resume here (Contact info, Education, Technical Skills, Projects, Work Experience, Certifications)..."
            className="w-full rounded-xl bg-slate-900 border border-slate-800 p-4 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 leading-relaxed resize-y"
          />
        </div>
      )}

      {/* Extracted Text Preview & Confirmation Section */}
      {extractedPreview && (
        <div className="mt-8 pt-6 border-t border-slate-800 space-y-4 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Resume Text Ready for Interviewer</span>
            </div>
            <span className="text-xs text-slate-400">
              Review and edit below if needed before proceeding
            </span>
          </div>

          <textarea
            rows={8}
            value={extractedPreview}
            onChange={(e) => {
              setExtractedPreview(e.target.value);
              setResumeText(e.target.value);
            }}
            className="w-full rounded-xl bg-slate-900/70 border border-slate-800 p-4 text-xs font-mono text-slate-300 focus:outline-none focus:border-brand-500 leading-relaxed resize-y"
          />

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <button
              onClick={() => {
                setExtractedPreview('');
                setSelectedFile(null);
                setResumeText('');
              }}
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              Clear & Upload Different File
            </button>

            <button
              onClick={handleProceed}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <span>Confirm & Start Interview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
