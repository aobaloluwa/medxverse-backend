import { Router } from 'express';
import { integrationController } from './integration.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.post('/connections', (req, res, next) =>
  integrationController.createConnection(req, res, next)
);

router.get('/connections', (req, res, next) =>
  integrationController.getConnections(req, res, next)
);

router.get('/messages', (req, res, next) =>
  integrationController.getMessages(req, res, next)
);

export default router;