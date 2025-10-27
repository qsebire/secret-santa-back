import { z } from 'zod';

export const EventSchema = z.object({
    userId: z.string(),
    name: z.string().min(2, "Le nom de l'événement est trop court."),
    budget: z.number().min(0),
    eventDate: z.iso.date(),
    emailSubject: z.string().min(2, "Le sujet de l'email est trop court"),
    emailContent: z
        .string()
        .min(2, "Le contenu de l'email est trop court")
        .max(10000, "Le contenu de l'email est trop long.")
        .refine((val) => /<p>.*<\/p>/.test(val), {
            message: 'Le contenu doit contenir au moins un paragraphe HTML',
        }),
});

export type EventType = z.infer<typeof EventSchema>;
