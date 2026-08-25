import React from 'react';
import { useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import ResumeDrawer from './components/ResumeDrawer';
import LandingPage from './pages/LandingPage';
import ResumeUploadPage from './pages/ResumeUploadPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import InterviewChatPage from './pages/InterviewChatPage';
import ReportPage from './pages/ReportPage';

export default function App() {
  const { currentStep } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Slide-over Resume Inspector Drawer */}
      <ResumeDrawer />

      {/* Main Routed Page Content */}
      <div className="flex-1">
        {currentStep === 'landing' && <LandingPage />}
        {currentStep === 'upload' && <ResumeUploadPage />}
        {currentStep === 'builder' && <ResumeBuilderPage />}
        {currentStep === 'interview' && <InterviewChatPage />}
        {currentStep === 'report' && <ReportPage />}
      </div>
    </div>
  );
}
