import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Trash2,
  CheckCircle2,
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Layers,
  Code2,
  Award,
  Sparkles,
  Eye
} from 'lucide-react';

export default function ResumeBuilderPage() {
  const { setCurrentStep, beginInterviewSession, setResumeText, setResumeFileName } = useApp();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Form State
  const [personal, setPersonal] = useState({
    fullName: '',
    targetRole: 'Full-Stack Software Engineer',
    email: '',
    phone: '',
    location: '',
    github: '',
    linkedin: ''
  });

  const [education, setEducation] = useState({
    degree: 'B.Tech in Computer Science and Engineering',
    institute: '',
    year: '2024',
    score: '8.8 CGPA'
  });

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: '',
      problem: '',
      techStack: 'React, Node.js, Express, PostgreSQL, Tailwind CSS',
      contribution: '',
      metrics: ''
    }
  ]);

  const [experience, setExperience] = useState([
    {
      id: 1,
      company: '',
      role: '',
      duration: '',
      responsibilities: '',
      impact: ''
    }
  ]);

  const [skills, setSkills] = useState({
    languages: 'JavaScript, TypeScript, Python, SQL',
    frameworks: 'React, Node.js, Express, Tailwind CSS, Next.js',
    databases: 'PostgreSQL, MongoDB, Redis',
    tools: 'Git, Docker, Postman, Jest, AWS'
  });

  const [certifications, setCertifications] = useState('');
  const [achievements, setAchievements] = useState('');

  // Step definitions
  const steps = [
    { id: 'personal', title: 'Personal Info & Target Role', icon: User },
    { id: 'education', title: 'Education', icon: GraduationCap },
    { id: 'projects', title: 'Projects (Repeatable)', icon: Layers },
    { id: 'experience', title: 'Work Experience / Internships', icon: Briefcase },
    { id: 'skills', title: 'Technical Skills & Tools', icon: Code2 },
    { id: 'awards', title: 'Certifications & Achievements', icon: Award },
  ];

  // Dynamic Project handlers
  const addProject = () => {
    setProjects([
      ...projects,
      {
        id: Date.now(),
        name: '',
        problem: '',
        techStack: '',
        contribution: '',
        metrics: ''
      }
    ]);
  };

  const removeProject = (id) => {
    if (projects.length <= 1) return;
    setProjects(projects.filter((p) => p.id !== id));
  };

  const updateProject = (id, field, value) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  // Dynamic Experience handlers
  const addExperience = () => {
    setExperience([
      ...experience,
      {
        id: Date.now(),
        company: '',
        role: '',
        duration: '',
        responsibilities: '',
        impact: ''
      }
    ]);
  };

  const removeExperience = (id) => {
    setExperience(experience.filter((e) => e.id !== id));
  };

  const updateExperience = (id, field, value) => {
    setExperience(experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  // Compile full structured markdown resume
  const compileResume = () => {
    let markdown = `# ${personal.fullName || 'Candidate'}\n`;
    markdown += `**Target Role:** ${personal.targetRole || 'Software Engineer'}\n`;
    const contactParts = [];
    if (personal.email) contactParts.push(`Email: ${personal.email}`);
    if (personal.phone) contactParts.push(`Phone: ${personal.phone}`);
    if (personal.location) contactParts.push(`Location: ${personal.location}`);
    if (personal.github) contactParts.push(`GitHub: ${personal.github}`);
    if (personal.linkedin) contactParts.push(`LinkedIn: ${personal.linkedin}`);
    if (contactParts.length > 0) {
      markdown += `${contactParts.join(' | ')}\n\n`;
    }

    markdown += `## EDUCATION\n`;
    markdown += `- **${education.degree || 'Degree'}** — ${education.institute || 'University / Institute'} (${education.year || 'Graduation Year'})${education.score ? ` | Grade: ${education.score}` : ''}\n\n`;

    markdown += `## TECHNICAL SKILLS\n`;
    if (skills.languages) markdown += `- **Languages:** ${skills.languages}\n`;
    if (skills.frameworks) markdown += `- **Frameworks & Libraries:** ${skills.frameworks}\n`;
    if (skills.databases) markdown += `- **Databases & Caching:** ${skills.databases}\n`;
    if (skills.tools) markdown += `- **Tools & Platforms:** ${skills.tools}\n`;
    markdown += `\n`;

    markdown += `## PROJECTS\n`;
    projects.forEach((proj, idx) => {
      if (proj.name || proj.problem) {
        markdown += `### ${idx + 1}. ${proj.name || 'Project'}\n`;
        if (proj.techStack) markdown += `- **Tech Stack:** ${proj.techStack}\n`;
        if (proj.problem) markdown += `- **Problem Solved:** ${proj.problem}\n`;
        if (proj.contribution) markdown += `- **Key Contributions:** ${proj.contribution}\n`;
        if (proj.metrics) markdown += `- **Measurable Outcome / Impact:** ${proj.metrics}\n`;
        markdown += `\n`;
      }
    });

    const validExp = experience.filter((e) => e.company || e.role);
    if (validExp.length > 0) {
      markdown += `## WORK EXPERIENCE & INTERNSHIPS\n`;
      validExp.forEach((exp) => {
        markdown += `### ${exp.role || 'Role'} — ${exp.company || 'Company'}${exp.duration ? ` (${exp.duration})` : ''}\n`;
        if (exp.responsibilities) markdown += `- **Responsibilities:** ${exp.responsibilities}\n`;
        if (exp.impact) markdown += `- **Impact:** ${exp.impact}\n`;
        markdown += `\n`;
      });
    }

    if (certifications.trim()) {
      markdown += `## CERTIFICATIONS\n`;
      certifications.split('\n').filter(Boolean).forEach((c) => {
        markdown += `- ${c.replace(/^[#\-*]\s*/, '')}\n`;
      });
      markdown += `\n`;
    }

    if (achievements.trim()) {
      markdown += `## ACHIEVEMENTS & EXTRACURRICULARS\n`;
      achievements.split('\n').filter(Boolean).forEach((a) => {
        markdown += `- ${a.replace(/^[#\-*]\s*/, '')}\n`;
      });
      markdown += `\n`;
    }

    return markdown.trim();
  };

  const handleFinalSubmit = () => {
    if (!personal.fullName.trim()) {
      alert('Please enter your full name in Step 1 before continuing.');
      setCurrentStepIndex(0);
      return;
    }
    const compiled = compileResume();
    setResumeText(compiled);
    setResumeFileName(`${personal.fullName.replace(/\s+/g, '_')}_Resume.md`);
    setShowPreviewModal(true);
  };

  const handleConfirmAndStart = async () => {
    const compiled = compileResume();
    setResumeText(compiled);
    setShowPreviewModal(false);
    await beginInterviewSession(compiled, {
      fullName: personal.fullName,
      targetRole: personal.targetRole
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
      {/* Top back button */}
      <button
        onClick={() => setCurrentStep('landing')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-slate-200 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Resume Builder</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Build Your Engineering Profile
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Complete the sections below to automatically compile an interview-ready resume.
          </p>
        </div>

        <button
          onClick={() => {
            const compiled = compileResume();
            setResumeText(compiled);
            setShowPreviewModal(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Eye className="w-4 h-4 text-brand-400" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Step Progress Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 mb-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === currentStepIndex;
          const isDone = idx < currentStepIndex;

          return (
            <button
              key={step.id}
              onClick={() => setCurrentStepIndex(idx)}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                isActive
                  ? 'bg-brand-500/15 border-brand-500/50 text-white shadow-lg shadow-brand-500/10 ring-1 ring-brand-500/30'
                  : isDone
                  ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                  : 'bg-slate-950/60 border-slate-850 text-slate-500 hover:bg-slate-900/40'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <Icon className={`w-4 h-4 ${isActive ? 'text-brand-400' : isDone ? 'text-emerald-400' : 'text-slate-600'}`} />
                <span className="text-[10px] font-mono text-slate-500">0{idx + 1}</span>
              </div>
              <span className="text-xs font-semibold leading-tight line-clamp-1">
                {step.title.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Form Container */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 text-left">
        {/* STEP 0: Personal Info & Target Role */}
        {currentStepIndex === 0 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-brand-400" />
              <span>Personal Information & Target Role</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={personal.fullName}
                  onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })}
                  placeholder="e.g. Jordan Smith"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Target Role / Track <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={personal.targetRole}
                  onChange={(e) => setPersonal({ ...personal, targetRole: e.target.value })}
                  placeholder="e.g. Full-Stack Developer, Backend Engineer, ML Engineer"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={personal.email}
                  onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
                  placeholder="e.g. jordan.smith@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub / Portfolio URL</label>
                <input
                  type="text"
                  value={personal.github}
                  onChange={(e) => setPersonal({ ...personal, github: e.target.value })}
                  placeholder="e.g. github.com/jordansmith"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn Profile</label>
                <input
                  type="text"
                  value={personal.linkedin}
                  onChange={(e) => setPersonal({ ...personal, linkedin: e.target.value })}
                  placeholder="e.g. linkedin.com/in/jordansmith"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location / Phone</label>
                <input
                  type="text"
                  value={personal.location}
                  onChange={(e) => setPersonal({ ...personal, location: e.target.value })}
                  placeholder="e.g. San Francisco, CA"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: Education */}
        {currentStepIndex === 1 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-brand-400" />
              <span>Education Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Degree & Branch / Major <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={education.degree}
                  onChange={(e) => setEducation({ ...education, degree: e.target.value })}
                  placeholder="e.g. B.Tech in Computer Science and Engineering"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  College / University Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={education.institute}
                  onChange={(e) => setEducation({ ...education, institute: e.target.value })}
                  placeholder="e.g. UC Berkeley, IIT Delhi, etc."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Graduation Year (or Expected)</label>
                <input
                  type="text"
                  value={education.year}
                  onChange={(e) => setEducation({ ...education, year: e.target.value })}
                  placeholder="e.g. 2024"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">CGPA / Percentage / Grade</label>
                <input
                  type="text"
                  value={education.score}
                  onChange={(e) => setEducation({ ...education, score: e.target.value })}
                  placeholder="e.g. 3.8 / 4.0 or 8.5 CGPA"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Projects (Repeatable) */}
        {currentStepIndex === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-brand-400" />
                  <span>Key Technical Projects</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  The interviewer will probe deeply into these projects (architecture, DB schema, APIs, and tradeoffs).
                </p>
              </div>

              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-400 border border-brand-500/25 text-xs font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="space-y-6">
              {projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 relative space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-bold text-brand-300 font-mono">
                      PROJECT #{idx + 1}
                    </span>
                    {projects.length > 1 && (
                      <button
                        onClick={() => removeProject(proj.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                        title="Remove project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Project Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                        placeholder="e.g. CloudSync — Distributed File Storage"
                        className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Tech Stack Used <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={proj.techStack}
                        onChange={(e) => updateProject(proj.id, 'techStack', e.target.value)}
                        placeholder="e.g. React, Node.js, PostgreSQL, Redis, AWS S3"
                        className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Problem It Solves
                      </label>
                      <textarea
                        rows={2}
                        value={proj.problem}
                        onChange={(e) => updateProject(proj.id, 'problem', e.target.value)}
                        placeholder="e.g. Users needed an end-to-end encrypted backup service with instant chunked file uploading."
                        className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Your Specific Contributions & Architecture Role
                      </label>
                      <textarea
                        rows={2}
                        value={proj.contribution}
                        onChange={(e) => updateProject(proj.id, 'contribution', e.target.value)}
                        placeholder="e.g. Designed multipart upload REST endpoints, implemented chunk hashing in WebWorkers, and built JWT authentication with Redis session revoking."
                        className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Measurable Outcome / Metrics / Performance
                      </label>
                      <input
                        type="text"
                        value={proj.metrics}
                        onChange={(e) => updateProject(proj.id, 'metrics', e.target.value)}
                        placeholder="e.g. Handled 2GB+ files with 40% faster upload speeds; supported 1,000 concurrent active users."
                        className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Work Experience / Internships */}
        {currentStepIndex === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-brand-400" />
                  <span>Work Experience & Internships</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Add prior internships or full-time roles (Optional for freshers).
                </p>
              </div>

              <button
                type="button"
                onClick={addExperience}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-400 border border-brand-500/25 text-xs font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Experience</span>
              </button>
            </div>

            {experience.length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-900/50 border border-dashed border-slate-800 text-center">
                <p className="text-xs text-slate-400">No work experience added. Freshers can skip directly to Skills!</p>
                <button
                  type="button"
                  onClick={addExperience}
                  className="mt-3 text-xs text-brand-400 font-bold hover:underline"
                >
                  + Click here to add an internship or job
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {experience.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 relative space-y-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <span className="text-xs font-bold text-indigo-300 font-mono">
                        EXPERIENCE #{idx + 1}
                      </span>
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                        title="Remove experience"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Company Name</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          placeholder="e.g. Acme Corp"
                          className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Role / Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                          placeholder="e.g. Software Engineer Intern"
                          className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Duration</label>
                        <input
                          type="text"
                          value={exp.duration}
                          onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                          placeholder="e.g. June 2023 – August 2023"
                          className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Key Responsibilities</label>
                        <textarea
                          rows={2}
                          value={exp.responsibilities}
                          onChange={(e) => updateExperience(exp.id, 'responsibilities', e.target.value)}
                          placeholder="e.g. Built automated end-to-end test suites; refactored legacy Express routes into TypeScript."
                          className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Quantifiable Impact</label>
                        <input
                          type="text"
                          value={exp.impact}
                          onChange={(e) => updateExperience(exp.id, 'impact', e.target.value)}
                          placeholder="e.g. Improved test coverage by 30% and resolved 15+ high-priority bug tickets."
                          className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Skills & Tools */}
        {currentStepIndex === 4 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-brand-400" />
              <span>Technical Skills & Frameworks</span>
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Programming Languages
                </label>
                <input
                  type="text"
                  value={skills.languages}
                  onChange={(e) => setSkills({ ...skills, languages: e.target.value })}
                  placeholder="e.g. JavaScript (ES6+), TypeScript, Python, SQL, C++, Java"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Frameworks & Frontend / Backend Libraries
                </label>
                <input
                  type="text"
                  value={skills.frameworks}
                  onChange={(e) => setSkills({ ...skills, frameworks: e.target.value })}
                  placeholder="e.g. React, Next.js, Node.js, Express, Tailwind CSS, Redux, Django"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Databases & Caching
                </label>
                <input
                  type="text"
                  value={skills.databases}
                  onChange={(e) => setSkills({ ...skills, databases: e.target.value })}
                  placeholder="e.g. PostgreSQL, MongoDB, MySQL, Redis"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  DevOps, Cloud, Testing & Tools
                </label>
                <input
                  type="text"
                  value={skills.tools}
                  onChange={(e) => setSkills({ ...skills, tools: e.target.value })}
                  placeholder="e.g. Docker, AWS (S3, EC2), Git, Postman, Jest, Linux, GitHub Actions"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Certifications & Achievements */}
        {currentStepIndex === 5 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-400" />
              <span>Certifications & Achievements</span>
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Certifications (One per line)
                </label>
                <textarea
                  rows={3}
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                  placeholder="e.g. AWS Certified Solutions Architect Associate (2024)&#10;Meta Front-End Developer Professional Certificate"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Hackathons, Competitions & Honors (One per line)
                </label>
                <textarea
                  rows={3}
                  value={achievements}
                  onChange={(e) => setAchievements(e.target.value)}
                  placeholder="e.g. Winner (1st place) at City Hackathon 2023&#10;Solved 450+ LeetCode problems (Top 8% rating)"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-600 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Wizard Navigation Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800">
          <button
            type="button"
            disabled={currentStepIndex === 0}
            onClick={() => setCurrentStepIndex((prev) => Math.max(0, prev - 1))}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-3">
            {currentStepIndex < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-500/20 flex items-center gap-2 transition-all"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-brand-500/25 flex items-center gap-2 transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Compile & Review Resume</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation & Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl animate-slide-up">
            {/* Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-400" />
                <div>
                  <h3 className="text-base font-bold text-white">Review Generated Resume</h3>
                  <p className="text-xs text-slate-400">
                    Confirm that your profile details look correct before launching the interview.
                  </p>
                </div>
              </div>
            </div>

            {/* Markdown Preview Content */}
            <div className="p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed bg-slate-950/50">
              {compileResume()}
            </div>

            {/* Modal Actions */}
            <div className="p-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950/70">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="text-xs text-slate-400 hover:text-white px-3 py-2"
              >
                Edit Resume Details
              </button>

              <button
                onClick={handleConfirmAndStart}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Looks Great — Start Interview</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
