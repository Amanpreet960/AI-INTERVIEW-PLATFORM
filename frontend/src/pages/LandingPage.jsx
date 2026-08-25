import React from 'react';
import { useApp } from '../context/AppContext';
import { UploadCloud, PenTool, Sparkles, CheckCircle2, ShieldCheck, Terminal, Layers, ArrowRight, Zap, Target, Award } from 'lucide-react';

export default function LandingPage() {
  const { setCurrentStep, beginInterviewSession, setResumeText, setResumeFileName } = useApp();

  // Quick starter demo resume for one-click testing
  const loadDemoResume = () => {
    const demo = `# Alex Rivera
Target Role: Full-Stack Software Engineer
Email: alex.rivera@example.com | GitHub: github.com/alexrivera | LinkedIn: linkedin.com/in/alexrivera

## EDUCATION
- B.S. in Computer Science — Stanford University (2020 – 2024) | GPA: 3.85 / 4.0

## TECHNICAL SKILLS
- Languages: JavaScript (ES6+), TypeScript, Python, SQL, HTML5/CSS3
- Frameworks & Libraries: React, Next.js, Node.js, Express, Tailwind CSS, Redux Toolkit
- Databases & Caching: PostgreSQL, MongoDB, Redis
- Tools & Cloud: Docker, AWS (S3, EC2), Git, Jest, Supertest, Postman

## PROJECTS
### 1. DevPulse — Real-Time Collaborative Code Editor & Runner
- Problem: Developers needed a seamless way to pair-program and run sandboxed code snippets concurrently without environment drift.
- Tech Stack: React, Node.js, WebSockets (Socket.io), Docker Engine API, Redis, Tailwind CSS
- Contributions: Built client-server WebSocket sync with Operational Transformation (OT) for conflict-free multi-user editing; engineered isolated Docker container runner for executing untrusted user code with CPU/memory limits.
- Metrics & Impact: Reduced sync latency to under 45ms across 10 concurrent active rooms; handled 500+ executed code runs daily with zero container breakout vulnerabilities.

### 2. ShopSphere — High-Throughput E-Commerce Microservices Platform
- Problem: Monolithic retail app experienced database locking and slow response times during promotional flash sales.
- Tech Stack: Next.js, Express, PostgreSQL, Redis Caching, RabbitMQ, Stripe API, Docker
- Contributions: Designed relational schema with normalized tables and composite indexes on order queries; implemented Redis cache-aside layer for product catalog, dropping read query load by 60%; decoupled order processing via RabbitMQ message broker.
- Metrics & Impact: Improved 95th percentile API response time from 420ms to 85ms; supported 2,500 requests/sec during simulated load testing with zero dropped orders.

## WORK EXPERIENCE
### Software Engineer Intern — ApexCloud Systems (June 2023 – Sept 2023)
- Engineered RESTful microservice APIs in Node.js/Express consuming PostgreSQL, serving 50,000+ daily active users.
- Automated API unit and integration test suite with Jest/Supertest, increasing overall backend test coverage from 54% to 88%.
- Optimized database query execution plans, indexing foreign keys on multi-tenant audit tables to reduce query latency by 35%.

## CERTIFICATIONS & ACHIEVEMENTS
- AWS Certified Cloud Practitioner (2023)
- 1st Place Winner — University Hackathon (2023) among 80+ participating teams`;

    setResumeFileName('Demo_Alex_Rivera_Resume.md');
    setResumeText(demo);
    beginInterviewSession(demo, { fullName: 'Alex Rivera', targetRole: 'Full-Stack Software Engineer' });
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden">
      {/* Background glowing gradient orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-brand-600/20 via-indigo-500/15 to-purple-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 flex-1 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-brand-500/30 text-brand-300 text-xs font-semibold shadow-inner mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4 text-brand-400 animate-pulse" />
          <span>Anthropic Claude Powered Realistic Technical Mock Interviews</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.15]">
          Ace Your Technical Interview <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Grounded in Your Real Resume
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          No generic algorithmic trivia. Our intelligent AI conducts deep, role-calibrated technical interviews probing your actual project architecture, schema decisions, API design, security, and scaling tradeoffs.
        </p>

        {/* Two Main Option Cards (Path A and Path B) */}
        <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl text-left">
          {/* Path A: Upload Existing Resume */}
          <div
            onClick={() => setCurrentStep('upload')}
            className="glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between cursor-pointer group relative overflow-hidden border border-slate-800 hover:border-brand-500/50 transition-all shadow-xl"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-brand-500/10 rounded-full blur-2xl group-hover:bg-brand-500/20 transition-all pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/25 flex items-center justify-center text-brand-400 mb-5 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all shadow-sm">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-500/15 text-brand-300 border border-brand-500/30 mb-2">
                PATH A
              </div>
              <h2 className="text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
                Upload Existing Resume
              </h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Upload your PDF, DOCX, or paste plain text. We’ll extract and index your projects, stack, and experience instantly.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-brand-400 text-sm font-semibold group-hover:translate-x-1 transition-transform">
              <span>Choose File / Paste Text</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Path B: Build Resume First */}
          <div
            onClick={() => setCurrentStep('builder')}
            className="glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between cursor-pointer group relative overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all shadow-xl"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                <PenTool className="w-6 h-6" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 mb-2">
                PATH B
              </div>
              <h2 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                Build Resume Step-by-Step
              </h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Don't have a formatted resume ready? Use our structured 6-step wizard to craft an interview-ready engineering profile.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-indigo-400 text-sm font-semibold group-hover:translate-x-1 transition-transform">
              <span>Launch Resume Builder</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Quick Demo Resume Button */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-xs text-slate-500">Want to test immediately?</span>
          <button
            onClick={loadDemoResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 hover:border-slate-700 transition-all shadow-sm"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Load Sample Full-Stack Resume & Start</span>
          </button>
        </div>

        {/* Feature Grid / Trust Factors */}
        <div className="mt-16 w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/70 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-200">Strict Resume Grounding</h3>
              <p className="text-xs text-slate-400 mt-1">
                Every question is tied directly to lines, metrics, and tools from your specific resume.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/70 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400 flex-shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-200">Deep Architecture Probing</h3>
              <p className="text-xs text-slate-400 mt-1">
                Probes client-server flow, DB normalization, auth patterns, security, and scaling limits.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/70 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-200">10-Section PDF Report</h3>
              <p className="text-xs text-slate-400 mt-1">
                Comprehensive score, mistake breakdowns, STAR analysis, and 10 targeted practice questions.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        AI Resume Interviewer &bull; Powered by Anthropic Claude &bull; Realistic Technical Practice
      </footer>
    </div>
  );
}
