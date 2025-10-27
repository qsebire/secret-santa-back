import express from 'express';
import { prisma } from '../prisma/client';
import { AssignmentSchema } from '../../shared/index';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const assignmentData = AssignmentSchema.parse(req.body);

        const assignment = await prisma.assignment.create({
            data: assignmentData,
        });
        res.status(201).json(assignment);
    } catch (err: any) {
        res.status(400).json({ error: err.error ?? err.message });
    }
});

export default router;
