import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

/**
 * Service to extract and clean text from uploaded files (PDF, DOCX, TXT)
 */
export async function parseResumeFile(file) {
  if (!file) {
    throw new Error('No file provided');
  }

  const { mimetype, originalname, buffer } = file;
  const extension = originalname.split('.').pop()?.toLowerCase();
  let extractedText = '';

  try {
    if (mimetype === 'application/pdf' || extension === 'pdf') {
      const pdfData = await pdfParse(buffer);
      extractedText = pdfData.text || '';
    } else if (
      mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mimetype === 'application/msword' ||
      extension === 'docx' ||
      extension === 'doc'
    ) {
      const docxResult = await mammoth.extractRawText({ buffer });
      extractedText = docxResult.value || '';
    } else if (mimetype.startsWith('text/') || extension === 'txt' || extension === 'md') {
      extractedText = buffer.toString('utf-8');
    } else {
      // Fallback: try reading as UTF-8 string
      extractedText = buffer.toString('utf-8');
    }

    const cleanText = sanitizeExtractedText(extractedText);
    if (!cleanText || cleanText.trim().length === 0) {
      throw new Error('Extracted text is empty. Please ensure the file contains readable text.');
    }

    return {
      filename: originalname,
      fileType: extension || mimetype,
      text: cleanText,
      charCount: cleanText.length,
      wordCount: cleanText.split(/\s+/).filter(Boolean).length
    };
  } catch (error) {
    console.error('Error parsing resume file:', error);
    throw new Error(`Failed to parse file "${originalname}": ${error.message}`);
  }
}

/**
 * Clean and normalize extracted text
 */
export function sanitizeExtractedText(text) {
  if (!text || typeof text !== 'string') return '';

  return text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Remove control characters (except newline, tab)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Collapse multiple blank lines into max 2
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
