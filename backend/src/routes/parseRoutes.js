import { Router } from 'express';
import multer from 'multer';
import { handleParseResume, handleValidateText } from '../controllers/parseController.js';

const router = Router();

// Configure Multer for memory storage (max 10MB file size)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'text/plain',
      'text/markdown'
    ];
    if (allowedTypes.includes(file.mimetype) || file.originalname.match(/\.(pdf|docx|doc|txt|md)$/i)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file format. Please upload a PDF, DOCX, or TXT file.'));
    }
  }
});

router.post('/', upload.single('resume'), handleParseResume);
router.post('/validate-text', handleValidateText);

export default router;
