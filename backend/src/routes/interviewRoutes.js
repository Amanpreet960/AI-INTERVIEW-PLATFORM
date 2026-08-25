import { Router } from 'express';
import {
  handleStartInterview,
  handleInterviewMessage,
  handleGenerateReport
} from '../controllers/interviewController.js';

const router = Router();

router.post('/start', handleStartInterview);
router.post('/message', handleInterviewMessage);
router.post('/report', handleGenerateReport);

export default router;
