import { Router } from 'express';
import { OrganizationController } from './organization.controller';
import { validateRequest } from '../../middleware/validate.middleware';
import { createOrgSchema, updateOrgSchema } from './organization.dto';
import { createMembershipSchema, updateMembershipSchema } from '../memberships/membership.dto';

const router = Router();
const controller = new OrganizationController();

/**
 * @swagger
 * /api/organizations:
 *   get:
 *     summary: Get all organizations
 *     tags: [Organizations]
 *     responses:
 *       200:
 *         description: List of organizations
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/organizations/{id}:
 *   get:
 *     summary: Get organization details (includes members and roles)
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Organization details with listed members
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.get('/:id', controller.getOne);

/**
 * @swagger
 * /api/organizations:
 *   post:
 *     summary: Create an organization
 *     tags: [Organizations]
 *     responses:
 *       201:
 *         description: Organization created
 */
router.post('/', validateRequest(createOrgSchema), controller.create);

/**
 * @swagger
 * /api/organizations/{id}:
 *   patch:
 *     summary: Update an organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Updated
 */
router.patch('/:id', validateRequest(updateOrgSchema), controller.update);

/**
 * @swagger
 * /api/organizations/{id}:
 *   delete:
 *     summary: Delete an organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete('/:id', controller.delete);

// --- Member Management (Nested) ---

/**
 * @swagger
 * /api/organizations/{id}/members:
 *   post:
 *     summary: Add a user to an organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userId, role]
 *             properties:
 *               userId: { type: string, format: uuid }
 *               role: { type: string, enum: [OWNER, ADMIN, MEMBER] }
 *     responses:
 *       201:
 *         description: Member added
 */
router.post('/:id/members', validateRequest(createMembershipSchema), controller.addMember);

/**
 * @swagger
 * /api/organizations/{id}/members/{userId}:
 *   patch:
 *     summary: Update a member's role in an organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: userId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [role]
 *             properties:
 *               role: { type: string, enum: [OWNER, ADMIN, MEMBER] }
 *     responses:
 *       200:
 *         description: Role updated
 */
router.patch('/:id/members/:userId', validateRequest(updateMembershipSchema), controller.updateMember);

/**
 * @swagger
 * /api/organizations/{id}/members/{userId}:
 *   delete:
 *     summary: Remove a member from an organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, format: uuid }
 *       - in: path
 *         name: userId
 *         required: true
 *         schema: { type: string, format: uuid }
 *     responses:
 *       200:
 *         description: Member removed
 */
router.delete('/:id/members/:userId', controller.removeMember);

export default router;
