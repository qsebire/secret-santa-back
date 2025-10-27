import { z } from 'zod';

export const GuestSchema = z.object({
    userID: z.string().optional(),
    eventId: z.string(),
    name: z.string().min(2, 'Le nom est trop court.'),
    email: z.email(),
});

export type GuestType = z.infer<typeof GuestSchema>;
