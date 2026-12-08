import { Router } from 'express';
import {
  getCssdBatches,
  createCssdBatch,
  updateCssdBatch,
} from './cssd.controller.js';

const router = Router();

router.get('/', getCssdBatches);
router.post('/', createCssdBatch);
router.patch('/:id', updateCssdBatch);

export default router;
