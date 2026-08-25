const API_BASE = '/api';

/**
 * Check backend health & AI engine status
 */
export async function checkServerHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch (err) {
    console.warn('Server health check error:', err);
    return { status: 'offline', hasApiKey: false };
  }
}

/**
 * Upload and parse resume file (PDF, DOCX, TXT)
 */
export async function uploadAndParseResume(file) {
  const formData = new FormData();
  formData.append('resume', file);

  const res = await fetch(`${API_BASE}/parse-resume`, {
    method: 'POST',
    body: formData,
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Failed to parse resume file.');
  }

  return data.data;
}

/**
 * Validate and clean direct text resume
 */
export async function validateResumeText(text) {
  const res = await fetch(`${API_BASE}/parse-resume/validate-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Failed to validate resume text.');
  }

  return data.data;
}

/**
 * Start the interview session with resume context
 */
export async function startInterview(resumeText, candidateInfo = {}) {
  const res = await fetch(`${API_BASE}/interview/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeText, candidateInfo }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Failed to start interview.');
  }

  return data.data;
}

/**
 * Send candidate response and receive next interviewer question
 */
export async function sendInterviewMessage(resumeText, history, userMessage, questionCount) {
  const res = await fetch(`${API_BASE}/interview/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeText, history, userMessage, questionCount }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Failed to process interview response.');
  }

  return data.data;
}

/**
 * Request final 10-section report generation
 */
export async function generateReport(resumeText, history) {
  const res = await fetch(`${API_BASE}/interview/report`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeText, history }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Failed to generate interview report.');
  }

  return data.data;
}
