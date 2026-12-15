import { Router } from 'express';
import { DepartmentController } from './department.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();
router.use(authenticate);

router.get('/', DepartmentController.list);
router.post('/', DepartmentController.create);
router.patch('/:id', DepartmentController.update);
router.delete('/:id', DepartmentController.remove);

export default router;
