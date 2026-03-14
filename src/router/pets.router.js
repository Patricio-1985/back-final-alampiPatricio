import { Router } from 'express';
import petsController from '../controllers/pets.controller.js';

const router = Router();

router.get('/', petsController.getAll);
router.get('/:pid', petsController.getById);
router.post('/', petsController.create);
router.put('/:pid', petsController.update);
router.delete('/:pid', petsController.remove);

export default router;
