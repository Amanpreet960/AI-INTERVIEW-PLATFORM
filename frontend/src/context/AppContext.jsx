import React, { createContext, useContext, useState, useEffect } from 'react';
import { checkServerHealth, startInterview, sendInterviewMessage, generateReport } from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Step state: 'landing' | 'upload' | 'builder' | 'interview' | 'report'
  const [currentStep, setCurrentStep] = useState('landing');

  // Resume state
  const [resumeText, setResumeText] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeBuilderData, setResumeBuilderData] = useState({
    personal: { fullName: '', email: '', phone: '', targetRole: '', linkedin: '', github: '' },
    education: { degree: '', institute: '', year: '', score: '' },
    projects: [
      {
        id: 'proj-1',
        name: '',
        problem: '',
        techStack: '',
        contribution: '',
        metrics: '',
      },
    ],
    experience: [],
    skills: {
      languages: '',
      frameworks: '',
      databases: '',
      tools: '',
    },
    certifications: [],
    achievements: [],
  });

  // Interview state
  const [interviewHistory, setInterviewHistory] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [isInterviewComplete, setIsInterviewComplete] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // App UI & Settings
  const [isResumeDrawerOpen, setIsResumeDrawerOpen] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [serverStatus, setServerStatus] = useState({ hasApiKey: false, aiEngine: 'Checking...', status: 'unknown' });
  const [errorMessage, setErrorMessage] = useState('');

  // Check backend health on mount
  useEffect(() => {
    async function loadHealth() {
      const health = await checkServerHealth();
      setServerStatus(health);
    }
    loadHealth();
  }, []);

  // Text-To-Speech helper
  const speakText = (text) => {
    if (!speechEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // stop previous
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Reset entire application
  const resetAll = () => {
    setCurrentStep('landing');
    setResumeText('');
    setResumeFileName('');
    setInterviewHistory([]);
    setQuestionCount(0);
    setIsInterviewComplete(false);
    setIsAiTyping(false);
    setReportData(null);
    setErrorMessage('');
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  };

  // Start interview from current resumeText
  const beginInterviewSession = async (customResumeText, customCandidateInfo = {}) => {
    const textToUse = customResumeText || resumeText;
    if (!textToUse || textToUse.trim().length === 0) {
      setErrorMessage('Please upload or build a resume before beginning the interview.');
      return false;
    }

    setResumeText(textToUse);
    setCurrentStep('interview');
    setIsAiTyping(true);
    setErrorMessage('');
    setInterviewHistory([]);
    setQuestionCount(1);
    setIsInterviewComplete(false);

    try {
      const result = await startInterview(textToUse, customCandidateInfo);
      const firstMessage = {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: result.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: result.mode,
      };

      setInterviewHistory([firstMessage]);
      setIsAiTyping(false);
      speakText(result.message);
      return true;
    } catch (error) {
      console.error('Failed to start interview:', error);
      setErrorMessage(error.message || 'Failed to connect with the interviewer.');
      setIsAiTyping(false);
      return false;
    }
  };

  // Submit candidate answer
  const submitCandidateAnswer = async (userAnswer) => {
    if (!userAnswer || userAnswer.trim().length === 0) return;

    const candidateMsg = {
      id: `msg-${Date.now()}`,
      role: 'candidate',
      content: userAnswer.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...interviewHistory, candidateMsg];
    setInterviewHistory(newHistory);
    setIsAiTyping(true);
    setErrorMessage('');

    try {
      const result = await sendInterviewMessage(
        resumeText,
        newHistory,
        userAnswer.trim(),
        questionCount
      );

      const aiMsg = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: result.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: result.mode,
      };

      setInterviewHistory([...newHistory, aiMsg]);
      setQuestionCount(result.questionNumber || questionCount + 1);
      setIsAiTyping(false);
      speakText(result.message);

      if (result.isComplete) {
        setIsInterviewComplete(true);
      }
    } catch (error) {
      console.error('Failed to send interview message:', error);
      setErrorMessage(error.message || 'Interviewer connection failed.');
      setIsAiTyping(false);
    }
  };

  // Finish interview and transition to report
  const triggerReportGeneration = async () => {
    setIsGeneratingReport(true);
    setCurrentStep('report');
    setErrorMessage('');

    try {
      const report = await generateReport(resumeText, interviewHistory);
      setReportData(report);
      setIsGeneratingReport(false);
    } catch (error) {
      console.error('Failed to generate report:', error);
      setErrorMessage(error.message || 'Failed to generate performance report.');
      setIsGeneratingReport(false);
    }
  };

  const value = {
    currentStep,
    setCurrentStep,
    resumeText,
    setResumeText,
    resumeFileName,
    setResumeFileName,
    resumeBuilderData,
    setResumeBuilderData,
    interviewHistory,
    setInterviewHistory,
    questionCount,
    isInterviewComplete,
    setIsInterviewComplete,
    isAiTyping,
    reportData,
    isGeneratingReport,
    isResumeDrawerOpen,
    setIsResumeDrawerOpen,
    speechEnabled,
    setSpeechEnabled,
    serverStatus,
    errorMessage,
    setErrorMessage,
    resetAll,
    beginInterviewSession,
    submitCandidateAnswer,
    triggerReportGeneration,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
