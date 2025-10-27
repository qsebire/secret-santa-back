import express from 'express';
import { prisma } from '../prisma/client';
import { EventSchema } from '../../shared/index';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const eventData = EventSchema.parse(req.body);

        const event = await prisma.event.create({ data: eventData });
        res.status(201).json(event);
    } catch (err: any) {
        res.status(400).json({ error: err.error ?? err.message });
    }
});

export default router;
