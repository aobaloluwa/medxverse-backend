import { Router } from 'express';
import {
  getDialysisSessions,
  createDialysisSession,
  updateDialysisSession,
} from './dialysis.controller.js';

const router = Router();

router.get('/', getDialysisSessions);
router.post('/', createDialysisSession);
router.patch('/:id', updateDialysisSession);

export default router;
