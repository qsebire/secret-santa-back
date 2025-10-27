import express from 'express';
import { prisma } from '../prisma/client';
import { GuestSchema } from '../../shared/index';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const guestData = GuestSchema.parse(req.body);

        const guest = await prisma.guest.create({ data: guestData });
        res.status(201).json(guest);
    } catch (err: any) {
        res.status(400).json({ error: err.error ?? err.message });
    }
});

export default router;
