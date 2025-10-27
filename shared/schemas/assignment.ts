import { z } from 'zod';

export const AssignmentSchema = z.object({
    eventId: z.string(),
    giverId: z.string(),
    receiverId: z.string(),
});

export type AssignmentType = z.infer<typeof AssignmentSchema>;
