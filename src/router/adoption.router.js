import { Router } from 'express';
import adoptionsController from '../controllers/adoptions.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Adoptions
 *   description: Adoption management
 */

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Get all adoptions
 *     tags: [Adoptions]
 *     responses:
 *       200:
 *         description: List of adoptions
 */
router.get('/', adoptionsController.getAll);

/**
 * @swagger
 * /api/adoptions/{aid}:
 *   get:
 *     summary: Get an adoption by ID
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Adoption found
 *       404:
 *         description: Adoption not found
 */
router.get('/:aid', adoptionsController.getById);

/**
 * @swagger
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Create an adoption
 *     tags: [Adoptions]
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Adoption created
 *       400:
 *         description: Pet already adopted
 *       404:
 *         description: User or pet not found
 */
router.post('/:uid/:pid', adoptionsController.create);

export default router;