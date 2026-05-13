import { Router } from 'express';
import { analyzeRepo } from '../controllers/repo.controller';

const router = Router();

router.get('/analyze', analyzeRepo);

export default router;