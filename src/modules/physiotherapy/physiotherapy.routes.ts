import { Router } from 'express';
import {
  getPhysioSessions,
  createPhysioSession,
  updatePhysioSession,
} from './physiotherapy.controller.js';

const router = Router();

router.get('/', getPhysioSessions);
router.post('/', createPhysioSession);
router.patch('/:id', updatePhysioSession);

export default router;
