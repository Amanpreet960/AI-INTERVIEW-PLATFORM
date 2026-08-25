import { sanitizeExtractedText } from './src/services/parserService.js';
import {
  startInterviewSession,
  processInterviewTurn,
  generateFinalReport,
  parseReportSections
} from './src/services/anthropicService.js';

async function runTests() {
  console.log('🧪 Starting AI Resume Interviewer Backend Test Suite...\n');

  // Test 1: Sanitizer
  console.log('Test 1: Sanitizing resume text...');
  const sampleRaw = '\r\n\r\n# John Doe\r\n\r\n\r\n\r\nTarget Role: Full-Stack Engineer\n\nSkills: React, Node.js\r\n';
  const clean = sanitizeExtractedText(sampleRaw);
  if (!clean.includes('\r') && clean.includes('John Doe')) {
    console.log('✅ Sanitizer passed!\n');
  } else {
    throw new Error('Sanitizer failed');
  }

  // Test 2: Start Interview
  console.log('Test 2: Starting Interview Session...');
  const sampleResume = `# Maya Lin
Target Role: Backend Software Engineer
Education: B.S. in CS, 2024
Projects:
1. MicroVault — Distributed Key-Value Store with Raft consensus in Node.js, Express, Redis. Handled 10k ops/sec.
2. EventFlow — Real-time event streaming pipeline using Kafka and PostgreSQL.
Skills: Node.js, TypeScript, PostgreSQL, Redis, Docker, Kafka`;

  const startRes = await startInterviewSession(sampleResume, { fullName: 'Maya Lin', targetRole: 'Backend Software Engineer' });
  console.log('Response mode:', startRes.mode);
  console.log('Question 1 generated:', startRes.message.slice(0, 100) + '...\n');
  if (!startRes.message) throw new Error('Start interview failed to return a question');
  console.log('✅ Start interview passed!\n');

  // Test 3: Follow-up question turn
  console.log('Test 3: Processing Candidate Turn...');
  const history = [
    { role: 'assistant', content: startRes.message }
  ];
  const userReply = 'Hi, I am Maya. I built MicroVault to understand consensus algorithms like Raft and achieve low latency key-value storage under high concurrency.';
  const turnRes = await processInterviewTurn(sampleResume, history, userReply, 1);
  console.log('Question 2 generated:', turnRes.message.slice(0, 100) + '...\n');
  if (!turnRes.message) throw new Error('Follow up turn failed to return question');
  console.log('✅ Turn processing passed!\n');

  // Test 4: Report Generation
  console.log('Test 4: Generating Final 10-Section Report...');
  const fullHistory = [
    { role: 'assistant', content: startRes.message },
    { role: 'candidate', content: userReply },
    { role: 'assistant', content: turnRes.message },
    { role: 'candidate', content: 'In MicroVault, we used Raft leader election with heartbeat timers of 150ms and persistent write-ahead logs in PostgreSQL to ensure durability.' }
  ];

  const reportRes = await generateFinalReport(sampleResume, fullHistory);
  if (!reportRes.reportMarkdown || !reportRes.structuredReport) {
    throw new Error('Report generation returned invalid data');
  }

  console.log('Report Score:', reportRes.structuredReport.score);
  console.log('Parsed Report Sections:', Object.keys(reportRes.structuredReport).join(', '));
  console.log('✅ Report generation and parsing passed!\n');

  console.log('🎉 ALL BACKEND TESTS PASSED SUCCESSFULLY!');
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
