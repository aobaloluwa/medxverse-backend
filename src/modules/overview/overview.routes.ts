import { Router } from 'express';
import {
  getKpis,
  getCensus,
  getAlerts,
  acknowledgeAlert,
  getForecasts,
} from './overview.controller.js';

const router = Router();

router.get('/kpis', getKpis);
router.get('/census', getCensus);
router.get('/alerts', getAlerts);
router.patch('/alerts/:id/ack', acknowledgeAlert);
router.get('/forecasts', getForecasts);

export default router;
