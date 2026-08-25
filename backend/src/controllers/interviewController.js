import {
  startInterviewSession,
  processInterviewTurn,
  generateFinalReport
} from '../services/anthropicService.js';

/**
 * Start an interview session with resume context
 */
export async function handleStartInterview(req, res) {
  try {
    const { resumeText, candidateInfo } = req.body;

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Resume text is required to start the interview.'
      });
    }

    const result = await startInterviewSession(resumeText, candidateInfo);

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Interview Start Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to start interview session.'
    });
  }
}

/**
 * Handle a message turn in the interview
 */
export async function handleInterviewMessage(req, res) {
  try {
    const { resumeText, history, userMessage, questionCount } = req.body;

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Resume context is missing.'
      });
    }

    if (!userMessage || userMessage.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Candidate message cannot be empty.'
      });
    }

    const result = await processInterviewTurn(
      resumeText,
      history || [],
      userMessage,
      questionCount || 1
    );

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Interview Message Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to process interview response.'
    });
  }
}

/**
 * Generate final 10-section report
 */
export async function handleGenerateReport(req, res) {
  try {
    const { resumeText, history } = req.body;

    if (!resumeText) {
      return res.status(400).json({
        success: false,
        error: 'Resume text is required to generate the final report.'
      });
    }

    if (!history || history.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Interview history is required to generate a performance report.'
      });
    }

    const result = await generateFinalReport(resumeText, history);

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Report Generation Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate interview report.'
    });
  }
}
