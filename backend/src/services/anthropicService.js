import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT, REPORT_GENERATION_INSTRUCTION } from '../prompts/systemPrompt.js';

const getAnthropicClient = () => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'your_anthropic_api_key_here' || apiKey.trim() === '') {
    return null;
  }
  return new Anthropic({ apiKey: apiKey.trim() });
};

const getModel = () => {
  return process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022';
};

/**
 * Start the interview by sending the resume context and asking Claude for the opening question
 */
export async function startInterviewSession(resumeText, candidateInfo = {}) {
  if (!resumeText || resumeText.trim().length === 0) {
    throw new Error('Resume text is required to start the interview.');
  }

  const client = getAnthropicClient();
  const systemInstruction = `${SYSTEM_PROMPT}\n\nCANDIDATE RESUME CONTEXT:\n\"\"\"\n${resumeText}\n\"\"\"`;

  if (!client) {
    console.warn('[AnthropicService] No ANTHROPIC_API_KEY detected. Using intelligent simulation mode.');
    return generateMockOpeningQuestion(resumeText, candidateInfo);
  }

  try {
    const response = await client.messages.create({
      model: getModel(),
      max_tokens: 1024,
      system: systemInstruction,
      messages: [
        {
          role: 'user',
          content: 'Hello, I am ready for the technical interview. Here is my resume context. Please introduce yourself briefly, calibrate to my background, and ask the first question to begin.'
        }
      ]
    });

    const aiMessage = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    return {
      message: aiMessage,
      questionNumber: 1,
      isComplete: false,
      mode: 'live',
      model: getModel()
    };
  } catch (error) {
    console.error('[AnthropicService] Error calling Claude API:', error);
    // Fallback to simulation mode if API fails (e.g. rate limit, invalid key)
    const mock = generateMockOpeningQuestion(resumeText, candidateInfo);
    mock.warning = `Claude API error (${error.message}). Switched to local fallback mode.`;
    return mock;
  }
}

/**
 * Continue the interview turn by turn
 */
export async function processInterviewTurn(resumeText, history, userMessage, questionCount = 1) {
  if (!userMessage || userMessage.trim().length === 0) {
    throw new Error('Candidate response cannot be empty.');
  }

  const client = getAnthropicClient();
  const systemInstruction = `${SYSTEM_PROMPT}\n\nCANDIDATE RESUME CONTEXT:\n\"\"\"\n${resumeText}\n\"\"\"`;

  // Format messages array for Anthropic API
  const formattedMessages = (history || []).map((msg) => ({
    role: msg.role === 'candidate' || msg.role === 'user' ? 'user' : 'assistant',
    content: msg.content
  }));

  // Append latest user response
  formattedMessages.push({
    role: 'user',
    content: userMessage
  });

  const nextQuestionNum = questionCount + 1;
  const isApproachingEnd = nextQuestionNum >= 9;

  if (!client) {
    return generateMockFollowUpQuestion(resumeText, history, userMessage, nextQuestionNum);
  }

  try {
    // If we've reached a good depth (8-12 questions), remind AI to conclude if appropriate
    let dynamicSystem = systemInstruction;
    if (nextQuestionNum >= 9) {
      dynamicSystem += `\n\n[INTERVIEW PROGRESS NOTE]: This is question turn #${nextQuestionNum}. If you have covered key projects, architecture, database, API, and problem-solving, you may conclude the interview on this or the next turn by letting the candidate know the interview is complete and the full report is being generated.`;
    }

    const response = await client.messages.create({
      model: getModel(),
      max_tokens: 1024,
      system: dynamicSystem,
      messages: formattedMessages
    });

    const aiMessage = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    const isComplete =
      aiMessage.toLowerCase().includes('interview is complete') ||
      aiMessage.toLowerCase().includes('interview is now complete') ||
      aiMessage.toLowerCase().includes('full report follows') ||
      nextQuestionNum >= 12;

    return {
      message: aiMessage,
      questionNumber: nextQuestionNum,
      isComplete,
      mode: 'live',
      model: getModel()
    };
  } catch (error) {
    console.error('[AnthropicService] Error continuing interview:', error);
    const mock = generateMockFollowUpQuestion(resumeText, history, userMessage, nextQuestionNum);
    mock.warning = `Claude API error (${error.message}). Switched to local fallback mode.`;
    return mock;
  }
}

/**
 * Generate the Final 10-Section Interview Report
 */
export async function generateFinalReport(resumeText, history) {
  const client = getAnthropicClient();
  const systemInstruction = `${SYSTEM_PROMPT}\n\nCANDIDATE RESUME CONTEXT:\n\"\"\"\n${resumeText}\n\"\"\"`;

  const transcript = (history || [])
    .map((msg, i) => `${msg.role === 'assistant' ? 'Interviewer' : 'Candidate'}: ${msg.content}`)
    .join('\n\n');

  const reportPrompt = `${REPORT_GENERATION_INSTRUCTION}\n\nFULL INTERVIEW TRANSCRIPT:\n\"\"\"\n${transcript}\n\"\"\"`;

  if (!client) {
    return generateMockReport(resumeText, history);
  }

  try {
    const response = await client.messages.create({
      model: getModel(),
      max_tokens: 4000,
      system: systemInstruction,
      messages: [
        {
          role: 'user',
          content: reportPrompt
        }
      ]
    });

    const reportMarkdown = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    return {
      reportMarkdown,
      structuredReport: parseReportSections(reportMarkdown),
      mode: 'live',
      model: getModel()
    };
  } catch (error) {
    console.error('[AnthropicService] Error generating report:', error);
    const mock = generateMockReport(resumeText, history);
    mock.warning = `Claude API error (${error.message}). Switched to local fallback mode.`;
    return mock;
  }
}

/**
 * Helper to parse markdown into structured section objects for high-fidelity UI rendering
 */
export function parseReportSections(markdown) {
  if (!markdown) return {};

  const sections = {};
  const sectionPatterns = [
    { key: 'overallPerformance', regex: /###?\s*1\.\s*Overall Performance([\s\S]*?)(?=###?\s*2\.|\n##\s|$)/i },
    { key: 'strengths', regex: /###?\s*2\.\s*Strengths([\s\S]*?)(?=###?\s*3\.|\n##\s|$)/i },
    { key: 'mistakes', regex: /###?\s*3\.\s*Mistakes[\s\S]*?([\s\S]*?)(?=###?\s*4\.|\n##\s|$)/i },
    { key: 'technicalSkills', regex: /###?\s*4\.\s*Technical Skills Analysis([\s\S]*?)(?=###?\s*5\.|\n##\s|$)/i },
    { key: 'communication', regex: /###?\s*5\.\s*Communication Analysis([\s\S]*?)(?=###?\s*6\.|\n##\s|$)/i },
    { key: 'resumeAnalysis', regex: /###?\s*6\.\s*Resume Analysis([\s\S]*?)(?=###?\s*7\.|\n##\s|$)/i },
    { key: 'improvementPlan', regex: /###?\s*7\.\s*Improvement Plan([\s\S]*?)(?=###?\s*8\.|\n##\s|$)/i },
    { key: 'futurePredictions', regex: /###?\s*8\.\s*Future Interview Prediction([\s\S]*?)(?=###?\s*9\.|\n##\s|$)/i },
    { key: 'practiceQuestions', regex: /###?\s*9\.\s*Recommended Practice Questions([\s\S]*?)(?=###?\s*10\.|\n##\s|$)/i },
    { key: 'finalRecommendation', regex: /###?\s*10\.\s*Final Recommendation([\s\S]*?)(?=$)/i }
  ];

  for (const item of sectionPatterns) {
    const match = markdown.match(item.regex);
    sections[item.key] = match ? match[1].trim() : '';
  }

  // Extract score if present
  const scoreMatch = markdown.match(/(?:Score|Overall Performance)[:\s]*([0-9]+(?:\.[0-9]+)?)\s*\/\s*10/i);
  sections.score = scoreMatch ? parseFloat(scoreMatch[1]) : 8.0;

  return sections;
}

// -------------------------------------------------------------
// INTELLIGENT SIMULATION / FALLBACK ENGINE
// -------------------------------------------------------------

function extractKeywords(resumeText) {
  const text = (resumeText || '').toLowerCase();
  const projects = [];
  const skills = [];

  // Extract common techs
  const commonTechs = ['react', 'node.js', 'express', 'python', 'django', 'mongodb', 'postgresql', 'mysql', 'docker', 'aws', 'typescript', 'javascript', 'graphql', 'redis', 'tailwind', 'next.js', 'vue'];
  for (const tech of commonTechs) {
    if (text.includes(tech)) skills.push(tech);
  }

  // Extract project names if markdown headers or bullets exist
  const lines = resumeText.split('\n');
  for (const line of lines) {
    if (line.match(/(?:project|app|system|platform|portal|dashboard)/i) && line.length < 80 && !line.includes(':')) {
      projects.push(line.replace(/^[#\-*\d.]+\s*/, '').trim());
    }
  }

  return {
    skills: skills.length > 0 ? skills : ['React', 'Node.js', 'SQL', 'REST APIs'],
    projects: projects.length > 0 ? projects : ['Primary Full-Stack Project']
  };
}

function generateMockOpeningQuestion(resumeText, candidateInfo) {
  const { skills, projects } = extractKeywords(resumeText);
  const primaryProject = projects[0] || 'your flagship project';
  const primarySkills = skills.slice(0, 3).join(', ');

  return {
    message: `Hello and welcome to your technical interview! I have reviewed your resume and noted your focus on ${primarySkills || 'software engineering'}.

To start off, could you please give me a brief introduction of yourself, your background, and what you're currently aiming for in your next role?`,
    questionNumber: 1,
    isComplete: false,
    mode: 'mock',
    isSimulation: true
  };
}

function generateMockFollowUpQuestion(resumeText, history, userMessage, questionNum) {
  const { skills, projects } = extractKeywords(resumeText);
  const primaryProject = projects[0] || 'your core application';
  const topSkill = skills[0] || 'JavaScript/TypeScript';
  const dbSkill = skills.find(s => ['mongodb', 'postgresql', 'mysql', 'sql', 'redis'].includes(s)) || 'database';

  const simulatedQuestions = [
    `Thanks for the introduction. Looking at your resume, let's dive into **${primaryProject}**. Could you walk me through the high-level architecture of this system and explain the reasoning behind your choice of the tech stack?`,
    `In **${primaryProject}**, how did you design the data layer and schema in **${dbSkill}**? Specifically, how did you handle relationships, indexing, and ensure query performance under higher loads?`,
    `Let's discuss API design and communication. Did you use REST or GraphQL in your projects? How did you approach authentication, authorization (like JWT or sessions), and error handling?`,
    `On the frontend side, how did you manage state and optimize rendering performance? How do you prevent unnecessary re-renders or manage bundle size as the application grows?`,
    `Security is a critical part of engineering. What measures did you implement in your projects to prevent common vulnerabilities like SQL injection, XSS, or unauthorized API access?`,
    `Let's talk about scalability and testing. If traffic to your project surged 10x overnight, what component would break first, and what caching or load-balancing strategy would you implement?`,
    `Looking back at **${primaryProject}**, what is one architectural or design decision you made that you would change if you were rebuilding it today, and why?`,
    `Great insights. That concludes all our technical interview questions! The interview is now complete, and your comprehensive 10-section performance report will be generated next.`
  ];

  const index = Math.min(questionNum - 2, simulatedQuestions.length - 1);
  const isComplete = index >= simulatedQuestions.length - 1;

  return {
    message: simulatedQuestions[index],
    questionNumber: questionNum,
    isComplete,
    mode: 'mock',
    isSimulation: true
  };
}

function generateMockReport(resumeText, history) {
  const { skills, projects } = extractKeywords(resumeText);
  const primaryProject = projects[0] || 'Full-Stack Application';
  const primarySkills = skills.join(', ') || 'React, Node.js, Express, PostgreSQL';

  const mockReportMarkdown = `# Final Interview Report

### 1. Overall Performance
Score: 8.2/10
The candidate demonstrated a solid technical grasp of full-stack engineering fundamentals, clearly articulating component interactions, state handling, and data flow. Answers were grounded in their real resume projects (${primaryProject}), with good awareness of architectural tradeoffs and backend security practices.

### 2. Strengths
- **Clear Architectural Articulation:** Successfully explained the end-to-end client-server architecture in ${primaryProject}, detailing how frontend views interact with backend API endpoints.
- **Security & Validation Mindset:** Demonstrated good awareness of input sanitation, token validation, and error boundaries.
- **Self-Awareness & Tradeoff Evaluation:** Articulated clear design changes they would make if rebuilding their project with modern caching and database indexing.

### 3. Mistakes & Weak Points
- **What was said:** When discussing scaling and high traffic bottlenecks, the candidate focused primarily on frontend lazy-loading rather than database connection pooling and horizontal scaling.
- **What was missing/wrong:** Lacked depth in database indexing strategies, connection limits, and CDN edge caching.
- **What a strong answer would have included:** A detailed breakdown of query latency, indexing on foreign keys, Redis caching layers, and stateless container autoscaling.
- **How to improve:** Study system design fundamentals for distributed caching (Redis/Memcached) and database query optimization.

### 4. Technical Skills Analysis
- **Strong Skills (Demonstrated):** ${primarySkills}
- **Weak / Shaky Skills:** Database indexing, connection pooling, CI/CD automated integration pipelines.
- **Skills Needing Revision:** Deep dive into JWT refresh token rotation strategies and rate limiting algorithms (e.g. Token Bucket / Leaky Bucket).
- **Claimed Skills Not Explained:** Advanced cloud deployment specifics (e.g., container orchestration, multi-region failover).

### 5. Communication Analysis
- **Confidence & Fluency:** Spoke with good confidence and clarity throughout the session.
- **Answer Structure:** Good logical flow; incorporating the STAR method (Situation, Task, Action, Result) more explicitly when describing project challenges will elevate responses further.
- **Pacing & Length:** Concise and directly to the point without excessive rambling.
- **Overall Professionalism:** High professional standard maintained across all technical inquiries.

### 6. Resume Analysis
- **Overstated / Vague Claims:** Ensure metrics are backed with explicit baseline numbers (e.g., "improved load time by 35% from 3.2s to 2.1s" instead of "improved performance").
- **Projects Needing Stronger Explanation:** Highlight individual contributions versus generic team deliverables.
- **Missing Metrics / Quantifiable Results:** Add benchmark figures for database query optimizations and API latency.
- **Technologies to Strengthen:** Deepen hands-on testing tools (Jest, Cypress, Supertest).

### 7. Prioritized Improvement Plan
- **High Priority (Immediate):** Master database indexing, indexing strategies (B-Tree, Hash), and caching patterns (Cache-Aside, Write-Through).
- **Medium Priority:** Practice explaining system design scaling bottlenecks (Load Balancers, Database Read Replicas).
- **Low Priority:** Add end-to-end integration testing suites (Playwright/Cypress) to personal projects.

### 8. Future Interview Prediction
- **Likely Struggle Areas:** Deep questions regarding database locking mechanisms, distributed transactions, or asynchronous worker queues (RabbitMQ/BullMQ).
- **Probable Questions to Expect:** "How do you handle race conditions during concurrent updates in your database?" and "Explain the difference between optimistic and pessimistic locking."

### 9. Recommended Practice Questions
1. [Medium] How do you prevent and mitigate the N+1 query problem when fetching relational data?
2. [Medium] Explain how JSON Web Tokens (JWT) work, their security vulnerabilities (like XSS vs CSRF storage), and how to implement token rotation.
3. [Hard] If your primary database CPU spikes to 95% under high write volume, how would you diagnose and resolve the bottleneck?
4. [Medium] What is the difference between client-side rendering (CSR), server-side rendering (SSR), and incremental static regeneration (ISR)?
5. [Medium] How does the event loop in Node.js handle asynchronous I/O, and what causes the event loop to block?
6. [Medium] How would you design a distributed rate limiter for a public API gateway?
7. [Medium] Explain how database transactions work, including ACID properties and isolation levels.
8. [Hard] How would you migrate a production database schema with zero downtime?
9. [Medium] What are CORS preflight requests (OPTIONS), and how do you properly configure security headers (CSP, HSTS)?
10. [Hard] Walk me through setting up an automated CI/CD pipeline with GitHub Actions, linting, unit tests, and container deployment.

### 10. Final Recommendation
- **Interview Readiness Score:** 8.2/10 — Ready for Mid-Level Technical Interviews
- **Top 3 Strengths:**
  1. Strong full-stack architectural reasoning and clarity.
  2. Clear project ownership and structured explanations.
  3. Solid API and frontend state management foundation.
- **Top 3 Weaknesses to Fix:**
  1. Depth in database optimization and query profiling.
  2. System scaling and distributed caching patterns.
  3. Quantifiable metric grounding on resume bullet points.
- **Single Most Important Change:** Quantify all project accomplishments with concrete metrics and study database query execution plans (EXPLAIN ANALYZE).
- **Recommended Next Step:** Build a small Redis caching layer on top of your primary project and benchmark the response times with k6 or Apache Bench.
`;

  return {
    reportMarkdown: mockReportMarkdown,
    structuredReport: parseReportSections(mockReportMarkdown),
    mode: 'mock',
    isSimulation: true
  };
}
