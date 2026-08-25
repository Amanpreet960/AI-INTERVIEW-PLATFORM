import { parseResumeFile, sanitizeExtractedText } from '../services/parserService.js';

/**
 * Handle file upload and text extraction (PDF, DOCX, TXT)
 */
export async function handleParseResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded. Please upload a PDF, DOCX, or TXT file.'
      });
    }

    const parsedData = await parseResumeFile(req.file);

    return res.status(200).json({
      success: true,
      message: 'Resume parsed successfully',
      data: parsedData
    });
  } catch (error) {
    console.error('Parse Controller Error:', error);
    return res.status(422).json({
      success: false,
      error: error.message || 'Failed to extract text from resume file.'
    });
  }
}

/**
 * Handle direct text validation and normalization
 */
export function handleValidateText(req, res) {
  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Resume text cannot be empty.'
      });
    }

    const cleanText = sanitizeExtractedText(text);
    return res.status(200).json({
      success: true,
      data: {
        text: cleanText,
        charCount: cleanText.length,
        wordCount: cleanText.split(/\s+/).filter(Boolean).length
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
